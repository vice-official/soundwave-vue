export type ButtonSize = 'sm' | 'md' | 'lg'
export type ButtonColor = 'dark' | 'light' | 'dark-transparent' | 'light-transparent'

export const sizeClasses: Record<ButtonSize, string> = {
    sm: 'size-8',
    md: 'size-11',
    lg: 'size-14',
}

export const iconSizeClasses: Record<ButtonSize, string> = {
    sm: 'size-4',
    md: 'size-5',
    lg: 'size-6',
}

export const colorClasses: Record<ButtonColor, string> = {
    'dark': 'bg-[#17171b] text-white hover:bg-[#2a2a2f]',
    'light': 'bg-white text-[#17171b] hover:bg-gray-100',
    'dark-transparent': 'bg-transparent text-white hover:bg-gray-100',
    'light-transparent': 'bg-transparent text-white hover:bg-gray-100',
}