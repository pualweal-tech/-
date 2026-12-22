import { createContext, useContext, ReactNode } from 'react';
import { ChevronLeft, X } from 'lucide-react';
import { Profile } from './data';

export type Section = '我的' | '动态' | '探索' | '通知' | '搜索';
export type PanelName =
  | 'settings'
  | 'profile'
  | 'stats'
  | 'friends'
  | 'contacts'
  | 'person'
  | 'following'
  | 'followers'
  | 'trip'
  | 'plan'
  | 'editTrip'
  | 'entry'
  | 'photo'
  | 'folder'
  | 'newFolder'
  | 'rename'
  | 'save'
  | 'place'
  | 'story'
  | 'results'
  | 'preferences'
  | 'info'
  | 'removeTrip'
  | 'removeFolder'
  | 'account'
  | 'reset'
  | 'terms'
  | 'privacy'
  | 'location'
  | 'notify';
export type Panel = { kind: PanelName; key?: string; extra?: string };
type Actions = {
  user: Profile;
  patch: (part: Partial<Profile>) => boolean;
  go: (tab: Section) => void;
  open: (kind: PanelName, key?: string, extra?: string) => void;
  close: (levels?: number) => void;
  toast: (message: string) => void;
  logout: () => void;
  login: (key: string, name?: string) => void;
};
export const AppContext = createContext<Actions>(null!);
export const useApp = () => useContext(AppContext);
export function Bar({
  title,
  action,
  exit = false,
}: {
  title: string;
  action?: ReactNode;
  exit?: boolean;
}) {
  const { close } = useApp();
  return (
    <header className="bar">
      <button className="icon" aria-label={exit ? '关闭' : '返回'} onClick={() => close()}>
        {exit ? <X /> : <ChevronLeft />}
      </button>
      <h2>{title}</h2>
      {action || <span />}
    </header>
  );
}
export function Empty({
  title,
  text,
  children,
}: {
  title: string;
  text?: string;
  children?: ReactNode;
}) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      {text && <p>{text}</p>}
      {children}
    </div>
  );
}
export function Pill({
  children,
  action,
  outline = false,
}: {
  children: ReactNode;
  action: () => void;
  outline?: boolean;
}) {
  return (
    <button className={'pill' + (outline ? ' outline' : '')} onClick={action}>
      {children}
    </button>
  );
}
