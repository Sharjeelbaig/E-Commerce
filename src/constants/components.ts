// Component variant constants for demos and examples

export const COMPONENT_VARIANTS = {
  // Button variants
  button: [
    'primary',
    'secondary',
    'outline',
    'ghost',
    'primary-glass',
    'secondary-glass',
    'outline-glass',
    'primary-neo',
    'secondary-neo',
    'outline-neo',
    'primary-skeuo',
    'secondary-skeuo',
    'outline-skeuo',
  ] as const,

  // Card variants
  card: [
    'default',
    'elevated',
    'default-glass',
    'elevated-glass',
    'default-neo',
    'elevated-neo',
    'default-skeuo',
    'elevated-skeuo',
  ] as const,

  // Input variants
  input: [
    'default',
    'primary',
    'secondary',
    'outline',
    'primary-glass',
    'secondary-glass',
    'outline-glass',
    'primary-neo',
    'secondary-neo',
    'outline-neo',
    'primary-skeuo',
    'secondary-skeuo',
    'outline-skeuo',
  ] as const,

  // Alert variants
  alert: ['info', 'success', 'warning', 'error'] as const,

  // Badge variants
  badge: [
    'default',
    'secondary',
    'success',
    'warning',
    'error',
    'info',
  ] as const,

  // Avatar variants
  avatar: ['circle', 'square', 'rounded'] as const,

  // Switch colors
  switchColor: ['primary', 'success', 'warning', 'error'] as const,

  // Progress variants
  progress: ['default', 'success', 'warning', 'error', 'info'] as const,

  // Tooltip positions
  tooltipPosition: ['top', 'bottom', 'left', 'right'] as const,
} as const

export const DESIGN_VARIANTS = ['default', 'glass', 'neo', 'skeuo'] as const

export const SIZE_VARIANTS = {
  small: ['xs', 'sm'] as const,
  standard: ['sm', 'md', 'lg'] as const,
  extended: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const,
} as const

// Code generation helpers
export const generateComponentCode = {
  button: (variant: string, props?: string) =>
    `<Button variant="${variant}"${props ? ` ${props}` : ''}>Click me</Button>`,

  card: (variant: string) =>
    `<Card variant="${variant}">
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Card content goes here...</p>
  </CardContent>
</Card>`,

  input: (variant: string) =>
    `<Input 
  variant="${variant}"
  label="Label"
  placeholder="Placeholder text..."
/>`,

  alert: (variant: string) =>
    `<Alert variant="${variant}" title="${variant.charAt(0).toUpperCase() + variant.slice(1)} Alert">
  Alert message content
</Alert>`,

  badge: (variant: string) => `<Badge variant="${variant}">${variant}</Badge>`,

  avatar: (variant: string) =>
    `<Avatar variant="${variant}" src="..." alt="User" />`,

  switch: (color: string) =>
    `<Switch color="${color}" label="${color} switch" defaultChecked />`,

  progress: (variant: string) =>
    `<Progress variant="${variant}" value={65} showLabel />`,

  tooltip: (variant: string) =>
    `<Tooltip content="Tooltip content" variant="${variant}">
  <Button>Hover me</Button>
</Tooltip>`,

  checkbox: (variant: string) =>
    `<Checkbox variant="${variant}" label="Checkbox label" />`,
} as const
