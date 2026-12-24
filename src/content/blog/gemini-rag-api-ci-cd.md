---
title: From Gemini to CI/CD: Building and Testing a RAG API with FastAPI and GitHub Actions
description: Build a RAG API with Google Gemini and FastAPI, test it by mocking the model, and run every check automatically with GitHub Actions.
date: 2025-08-31T07:44:47Z
medium: https://medium.com/@codebyaadi/from-gemini-to-ci-cd-building-and-testing-a-rag-api-with-fastapi-and-github-actions-d9ee32923979
---

_Updated in December 2026: the code now uses Google’s current Python SDK (`google-genai`) and models, because the ones in the original version were shut down._

The world is buzzing with applications powered by Large Language Models (LLMs) like Google Gemini. We see incredible demos, often born from the creative chaos of a Jupyter Notebook. But there’s a huge gap between a notebook and a robust, production-ready application. How do you ensure your brilliant RAG (Retrieval-Augmented Generation) logic doesn’t silently break with the next commit? How do you move from experimentation to engineering?

The answer lies in bridging the world of AI development with modern DevOps practices. In this tutorial, we’ll do exactly that. We will build a smart RAG API using Google Gemini and FastAPI. Then, we’ll go a step further and create a complete, automated CI (Continuous Integration) pipeline using GitHub Actions. This pipeline will test our application on every single push, ensuring its reliability and integrity while handling sensitive API keys with professional-grade security.

## What You’ll Learn

- **Build a Core RAG Service:** Combine a local knowledge base with Google Gemini to answer questions based on specific context.
- **Expose it as an API:** Wrap the RAG service in a fast, modern API using FastAPI.
- **Write Meaningful Tests:** Learn the critical skill of _mocking_ external services like the Gemini API to create fast, reliable, and cost-effective tests.
- **Automate Everything:** Implement a full CI pipeline with GitHub Actions to lint and test your code automatically.
- **Manage Secrets Securely:** Learn the industry-standard way to handle API keys using GitHub Actions Secrets.

## Prerequisites

Before we begin, make sure you have the following tools installed and configured:

- **Python 3.11+** and `pip`
- **Git** for version control
- A **GitHub account**
- Your favorite **code editor** (e.g., VS Code)
- A **Google AI Studio API key**. You can get one for free from [Google AI Studio](https://aistudio.google.com/app/apikey). Your API key must have permissions for both the Generative Model and the Embedding Model.

## Step 1: Project Setup & Virtual Environment

First things first, let’s set up our project directory and a virtual environment. This is a critical best practice that creates an isolated space for our project’s Python packages, preventing conflicts with other projects on your system.

### 1. Create the Project Directory

Open your terminal and run the following commands:

```bash
mkdir gemini-rag-api
cd gemini-rag-api
```

### 2. Create and Activate the Virtual Environment

Next, create a virtual environment named `venv` and activate it.

On macOS and Linux:

```bash
python3 -m venv venv
source venv/bin/activate
```

On Windows (Command Prompt):

```bat
python -m venv venv
venv\Scripts\activate
```

You’ll know it’s active because your terminal prompt will be prefixed with `(venv)`. All subsequent commands should be run inside this activated environment.

## Step 2: Architecting the RAG Service with Gemini

Our RAG system will have two core components, both powered by Gemini: a Retriever and a Generator.

1. **The Retriever**: This component finds relevant information from our knowledge base. We’ll use a local text file for knowledge, the **Gemini embedding model** (`gemini-embedding-2`) to create numerical vectors of our text, and an in-memory ChromaDB vector store for efficient search.
2. **The Generator**: This is our generative LLM, **Google Gemini** (`gemini-3.8-flash`). It will take the user's question and the retrieved context to generate a coherent answer.

First, create a simple text file named `knowledge_base.txt`.

```text
Mars is the fourth planet from the Sun and is known as the Red Planet.
Jupiter is the largest planet in our solar system and is a gas giant.
The Sun is a G-type main-sequence star at the center of the Solar System.
The Earth's atmosphere is composed of about 78% nitrogen, 21% oxygen, and 1% other gases.
```

Next, let’s build the Python service that orchestrates the RAG logic. Create a file named `rag_service.py`.

```python
import os

from chromadb import Client as ChromaClient
from google import genai
from google.genai import types


class RAGService:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY")
        if not api_key:
            raise ValueError("GEMINI_API_KEY environment variable not set.")
        self.client = genai.Client(api_key=api_key)

        self.generative_model_name = "gemini-3.8-flash"
        self.embedding_model_name = "gemini-embedding-2"

        self.chroma_client = ChromaClient()
        self.collection = self.chroma_client.create_collection(name="knowledge_base")

        self._load_and_embed_knowledge_base()

    def _embed(self, texts: list[str]) -> list[list[float]]:
        """Returns one embedding for each text."""
        response = self.client.models.embed_content(
            model=self.embedding_model_name,
            # A plain list of strings would be merged into a single embedding,
            # so each text gets its own Content object.
            contents=[types.Content(parts=[types.Part(text=t)]) for t in texts],
        )
        return [embedding.values for embedding in response.embeddings]

    def _load_and_embed_knowledge_base(self):
        """Loads the knowledge base from a file and stores embeddings."""
        try:
            with open("knowledge_base.txt", "r") as f:
                documents = [line.strip() for line in f.readlines() if line.strip()]

            print(f"Embedding {len(documents)} document(s)...")
            embeddings = self._embed(
                [f"title: none | text: {doc}" for doc in documents]
            )

            self.collection.add(
                embeddings=embeddings,
                documents=documents,
                ids=[f"id_{i}" for i in range(len(documents))],
            )
            print("Knowledge base loaded and embedded successfully.")
        except Exception as e:
            print(f"An error occurred while loading the knowledge base: {e}")
            raise

    def answer_question(self, question: str) -> str:
        """Answers a question using the RAG pattern."""
        [question_embedding] = self._embed(
            [f"task: question answering | query: {question}"]
        )

        results = self.collection.query(
            query_embeddings=[question_embedding], n_results=2
        )
        context = "\n".join(results["documents"][0])

        prompt = f"""
        Using ONLY the following context, answer the question.
        If the context does not contain the answer, say "I don't know".

        Context:
        {context}

        Question:
        {question}
        """

        try:
            response = self.client.models.generate_content(
                model=self.generative_model_name,
                contents=prompt,
            )
            return response.text
        except Exception as e:
            print(f"Error generating content with Gemini: {e}")
            return "Sorry, I encountered an error while generating the answer."
```

Two details matter in `_embed`. This model merges a plain list of strings into one embedding, so we wrap each text in its own `Content` object to get one embedding per line. And instead of a task setting, it reads the task from the text itself, which is why documents start with `title: none | text:` and questions with `task: question answering | query:`.

## Step 3: Building the FastAPI Endpoint

Now we’ll expose our RAG service over the web using FastAPI. This part of our application doesn’t need to change; it simply calls the `RAGService`, regardless of its internal implementation.

Create a file named `main.py`.

```python
import os
from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel
from dotenv import load_dotenv
from rag_service import RAGService

load_dotenv()

if not os.getenv("GEMINI_API_KEY"):
    raise RuntimeError("GEMINI_API_KEY not found in environment variables.")

app = FastAPI(
    title="Gemini RAG API",
    description="A simple API for a Retrieval-Augmented Generation service using Google Gemini.",
    version="1.0.0"
)

try:
    rag_service = RAGService()
except Exception as e:
    raise RuntimeError(f"Failed to initialize RAGService: {e}")

class QueryRequest(BaseModel):
    question: str

class QueryResponse(BaseModel):
    answer: str

@app.get("/", tags=["Health Check"])
def read_root():
    return {"status": "ok"}

@app.post("/query", response_model=QueryResponse, tags=["RAG"])
async def query_rag(request: QueryRequest):
    if not request.question:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Question field cannot be empty."
        )
    try:
        answer = rag_service.answer_question(request.question)
        return QueryResponse(answer=answer)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"An internal error occurred: {e}"
        )
```

## Step 4: Writing Smart Tests for the AI API

Automated tests are non-negotiable for robust applications. We will **mock** the external Gemini API calls to ensure our tests are fast, free, and completely deterministic. This allows us to validate our application’s logic in isolation.

One thing to watch: `main.py` creates the RAG service as soon as it is imported, and that would call Gemini. So the test swaps the service for a stand-in before importing the app.

Create a file named `test_main.py`.

```python
from unittest.mock import patch

from fastapi.testclient import TestClient

with patch("rag_service.RAGService"):
    from main import app

client = TestClient(app)


def test_read_root():
    """Test the health check endpoint."""
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}


def test_query_rag_with_mock(monkeypatch):
    """Test the /query endpoint by mocking the RAG service."""

    def mock_answer_question(question: str) -> str:
        return "This is a mocked Gemini response."

    monkeypatch.setattr("main.rag_service.answer_question", mock_answer_question)

    response = client.post("/query", json={"question": "What is Jupiter?"})

    assert response.status_code == 200
    response_data = response.json()
    assert "answer" in response_data
    assert response_data["answer"] == "This is a mocked Gemini response."


def test_query_with_empty_question():
    """Test that an empty question returns a 400 Bad Request error."""
    response = client.post("/query", json={"question": ""})
    assert response.status_code == 400
    assert response.json() == {"detail": "Question field cannot be empty."}
```

## Step 5: Automating Everything with GitHub Actions

Now for the automation. We’ll use a GitHub Actions workflow to run our tests on every code push. We will use **GitHub Actions Secrets** to securely manage our `GEMINI_API_KEY` without ever exposing it in our code.

First, create the necessary directories:

```bash
mkdir -p .github/workflows
```

Now, create the workflow file `ci-pipeline.yml`.

```yaml
name: Python CI Pipeline

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  build:
    runs-on: ubuntu-latest

    steps:
    - uses: actions/checkout@v7

    - name: Set up Python 3.12
      uses: actions/setup-python@v7
      with:
        python-version: "3.12"

    - name: Install dependencies
      run: |
        python -m pip install --upgrade pip
        pip install -r requirements.txt

    - name: Lint with flake8
      run: |
        flake8 . --count --select=E9,F63,F7,F82 --show-source --statistics
        flake8 . --count --exit-zero --max-complexity=10 --max-line-length=127 --statistics

    - name: Test with pytest
      env:
        GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}
      run: |
        pytest
```

### 🚨 How to Add Your API Key to GitHub Secrets

1. On GitHub, go to your repository’s **Settings** tab.
2. In the sidebar, navigate to **Secrets and variables** > **Actions**.
3. Click **New repository secret**.
4. Set the **Name** to `GEMINI_API_KEY` and paste your API key into the **Secret** field.
5. Click **Add secret**. Your workflow can now securely access this key.

## Step 6: Final Project Setup

To tie everything together, we need a `requirements.txt` file to manage our dependencies and a `.gitignore` file to keep our repository clean.

```text
fastapi
uvicorn[standard]
pydantic
python-dotenv
google-genai
chromadb
pytest
httpx
flake8
```

The `.gitignore` file is crucial for preventing sensitive files (like your local `.env` file) from being committed.

```text
# Python
__pycache__/
venv/
.env

# IDEs
.vscode/
.idea/
```

### Final Instructions

1. **Install Dependencies:** Make sure your `(venv)` is active and run:

   ```bash
   pip install -r requirements.txt
   ```

2. **Create Local Environment File:** Create a file named `.env` in your project root. **This file should NOT be committed to Git.** Add your API key to it:

   ```bash
   GEMINI_API_KEY="YOUR_GOOGLE_AI_STUDIO_KEY_HERE"
   ```

3. **Initialize Git and Push:**

   ```bash
   git init
   git add .
   git commit -m "Initial commit: Add RAG API with CI pipeline"
   git branch -M main
   # Add your remote repository from GitHub
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

Once you push your code, navigate to the “Actions” tab of your repository on GitHub. You should see your workflow start automatically and pass with flying colors!

## Conclusion & Next Steps

Congratulations! 🎉 You’ve successfully built and engineered an AI application. You now have a RAG API powered entirely by Google Gemini, wrapped in a robust FastAPI server, and protected by a fully automated CI pipeline.

This setup is the foundation for building production-grade AI systems. From here, you can explore several exciting next steps:

- **Continuous Deployment (CD):** Add another job to your workflow to automatically deploy your application to a cloud service.
- **Persistent Vector Database:** Replace the in-memory ChromaDB with a persistent solution like PostgreSQL with pgvector.
- **Advanced Logging and Monitoring:** Integrate logging to track requests, responses, and errors for real-world performance insights.
