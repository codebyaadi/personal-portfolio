import type { ComponentProps, ComponentType } from 'react';
import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import ArrowUpRight01Data from '@hugeicons/core-free-icons/ArrowUpRight01Icon';
import AiBrain01Data from '@hugeicons/core-free-icons/AiBrain01Icon';
import BrowserData from '@hugeicons/core-free-icons/BrowserIcon';
import CloudData from '@hugeicons/core-free-icons/CloudIcon';
import CodeData from '@hugeicons/core-free-icons/CodeIcon';
import DatabaseData from '@hugeicons/core-free-icons/DatabaseIcon';
import Github01Data from '@hugeicons/core-free-icons/Github01Icon';
import Linkedin01Data from '@hugeicons/core-free-icons/Linkedin01Icon';
import McpServerData from '@hugeicons/core-free-icons/McpServerIcon';
import Moon02Data from '@hugeicons/core-free-icons/Moon02Icon';
import Robot01Data from '@hugeicons/core-free-icons/Robot01Icon';
import ServerStack01Data from '@hugeicons/core-free-icons/ServerStack01Icon';
import SecurityCheckData from '@hugeicons/core-free-icons/SecurityCheckIcon';
import Sun03Data from '@hugeicons/core-free-icons/Sun03Icon';
import WorkflowSquare06Data from '@hugeicons/core-free-icons/WorkflowSquare06Icon';
import NewTwitterData from '@hugeicons/core-free-icons/NewTwitterIcon';
import YoutubeData from '@hugeicons/core-free-icons/YoutubeIcon';

export type Icon = ComponentType<
  Omit<ComponentProps<typeof HugeiconsIcon>, 'icon' | 'ref'>
>;

/**
 * Every icon on the site, all from Hugeicons (free, stroke rounded) so they
 * share one grid and one line weight. Imported one by one to keep the other
 * icons out of the build.
 */
function icon(data: IconSvgElement): Icon {
  return function SiteIcon(props) {
    return <HugeiconsIcon icon={data} strokeWidth={1.75} {...props} />;
  };
}

export const ArrowUpRightIcon = icon(ArrowUpRight01Data);
export const BrainIcon = icon(AiBrain01Data);
export const BrowserIcon = icon(BrowserData);
export const CloudIcon = icon(CloudData);
export const CodeIcon = icon(CodeData);
export const DatabaseIcon = icon(DatabaseData);
export const GithubIcon = icon(Github01Data);
export const LinkedinIcon = icon(Linkedin01Data);
export const McpIcon = icon(McpServerData);
export const MoonIcon = icon(Moon02Data);
export const RobotIcon = icon(Robot01Data);
export const ServerIcon = icon(ServerStack01Data);
export const ShieldCheckIcon = icon(SecurityCheckData);
export const SunIcon = icon(Sun03Data);
export const WorkflowIcon = icon(WorkflowSquare06Data);
export const XIcon = icon(NewTwitterData);
export const YoutubeIcon = icon(YoutubeData);
