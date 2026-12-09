// Holubičák – typy komponent (dokumentace)
export interface ButtonProps { variant?: 'primary'|'secondary'|'ghost'; size?: 'sm'|'lg'; square?: boolean; href?: string; disabled?: boolean; ariaLabel?: string; onClick?: () => void; children: string }
export interface TagProps { tone?: 'leaf'|'lime'|'forest'|'neutral'|'jaro'|'leto'|'podzim'|'zima'; children: string }
export interface CardProps { title: string; children?: string; image?: string; imageAlt?: string; contain?: boolean; kicker?: string; meta?: string; href?: string }
export interface NavbarProps { brand?: string; logo?: string; links?: { label: string; href?: string }[]; active?: string; cta?: { label: string; href?: string } }
export interface HeroProps { title: string; lead?: string; kicker?: string; cta?: { label: string; href?: string }; secondary?: { label: string; href?: string }; image?: string; imageAlt?: string; cover?: boolean }
export interface FieldProps { label: string; type?: string; placeholder?: string; hint?: string; error?: string; defaultValue?: string }
export interface NoticeProps { tone?: 'success'|'info'|'warning'|'danger'; word?: string; children: string }
