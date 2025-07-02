import { useState } from 'react'
import { Div } from '@/components/ui/Div'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { LayoutPreviewer, useLayoutPreviewer } from '@/components/ui/LayoutPreviewer'
import { useCopyToClipboard } from '@/hooks/useCopyToClipboard'
import { Avatar } from '@/components/ui/Avatar'
import { Skeleton } from '@/components/ui/Skeleton'

// Layout code samples
const LAYOUT_CODE = {
    'split-screen': `<Div className="flex h-screen overflow-hidden">
  <Div className="w-1/2 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Left Panel
  </Div>
  <Div className="w-1/2 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
    Right Panel
  </Div>
</Div>`,

    'sidebar-content': `<Div className="flex h-screen overflow-hidden">
  <Div className="w-1/4 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Sidebar
  </Div>
  <Div className="w-3/4 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
    Main Content
  </Div>
</Div>`,

    'header-content': `<Div className="flex flex-col h-screen overflow-hidden">
  <Div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Header
  </Div>
  <Div className="flex-1 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
    Content
  </Div>
</Div>`,

    'dashboard': `<Div className="flex flex-col h-screen overflow-hidden">
  <Div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Header
  </Div>
  <Div className="flex-1 flex">
    <Div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
      Sidebar
    </Div>
    <Div className="w-4/5 grid grid-cols-2 gap-4 p-4 bg-gray-300">
      <Div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 1</Div>
      <Div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 2</Div>
      <Div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 3</Div>
      <Div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 4</Div>
    </Div>
  </Div>
</Div>`,

    'holy-grail': `<Div className="flex flex-col h-screen overflow-hidden">
  <Div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Header
  </Div>
  <Div className="flex-1 flex">
    <Div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
      Sidebar
    </Div>
    <Div className="w-3/5 flex items-center justify-center bg-gray-300 text-gray-700 font-medium">
      Main Content
    </Div>
    <Div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">
      Aside
    </Div>
  </Div>
  <Div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">
    Footer
  </Div>
</Div>`,

    'card-grid': `<Div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4">
  {Array.from({ length: 6 }).map((_, i) => (
    <Div key={i} className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
      Card {i + 1}
    </Div>
  ))}
</Div>`,

    'masonry': `<Div className="grid grid-cols-3 gap-4 p-4">
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center row-span-2">
    Tall Card
  </Div>
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
    Card 2
  </Div>
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
    Card 3
  </Div>
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center col-span-2">
    Wide Card
  </Div>
  <Div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
    Card 5
  </Div>
</Div>`,

    'form': `<form className="max-w-md mx-auto p-6 bg-white rounded-lg shadow">
  <Div className="space-y-4">
    <Div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
      <Input 
        type="text" 
        placeholder="Enter your name"
      />
    </Div>
    <Div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
      <Input 
        type="email" 
        placeholder="Enter your email"
      />
    </Div>
    <Div className="flex justify-end space-x-2">
      <Button 
        type="button" 
        variant="secondary"
      >
        Cancel
      </Button>
      <Button 
        type="submit"
      >
        Submit
      </Button>
    </Div>
  </Div>
</form>`,

    'mobile-first': `<Div className="flex flex-col md:flex-row h-screen">
  <Div className="md:w-1/3 p-4 bg-gray-100">
    <Avatar size="lg" variant="circle" className="mb-2" />
    <Skeleton variant="text" width="75%" className="mb-2" />
    <Skeleton variant="text" width="50%" />
  </Div>
  <Div className="flex-1 p-4 bg-white">
    <Skeleton variant="rounded" height="1.25rem" width="100%" className="mb-4" />
    <Div className="space-y-2">
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="100%" />
      <Skeleton variant="text" width="75%" />
    </Div>
    <Div className="mt-6 flex flex-col sm:flex-row sm:justify-end space-y-2 sm:space-y-0 sm:space-x-2">
      <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
      <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
    </Div>
  </Div>
</Div>`
};

export function LayoutPage() {
    const [copiedCode, setCopiedCode] = useState<string | null>(null);
    const { copyToClipboard } = useCopyToClipboard(setCopiedCode);
    const { isOpen, activeLayout, openPreviewer, closePreviewer } = useLayoutPreviewer();

    return (
        <Div variant='default' padding="md" className="space-y-8">
            <header>
                <h1 className="text-3xl font-bold mb-2">Layout Gallery</h1>
                <p className="text-gray-500 mb-6">A collection of common layout patterns for modern web applications</p>
            </header>

            <Div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Split Screen Layout */}
                <Card>
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle className='w-full'>Split Screen Layout</CardTitle>
                        <Div className="flex *:m-1 w-auto">
                        <Button 
                            className='w-32'
                            onClick={() => copyToClipboard(LAYOUT_CODE['split-screen'], 'split-screen')}
                        >
                            {copiedCode === 'split-screen' ? 'Copied!' : 'Copy Code'}
                        </Button>
                        <Button 
                            variant='ghost' 
                            className='w-32'
                            onClick={() => openPreviewer('Split Screen Layout')}
                        >
                            Preview
                        </Button>
                        </Div>
                    </CardHeader>
                    <CardContent>
                        <Div className="flex overflow-hidden h-40 rounded-lg border">
                            <Div className="w-1/2 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Left Panel</Div>
                            <Div className="w-1/2 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Right Panel</Div>
                        </Div>
                        <p className="mt-4 text-sm text-gray-500">Perfect for landing pages with image and text, or comparison views.</p>
                    </CardContent>
                </Card>

                {/* Sidebar + Main Content Layout */}
                <Card>
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle className='w-full'>Sidebar + Main Content</CardTitle>
                        <Div className="flex *:m-1 w-auto">
                        <Button 
                            className='w-32'
                            onClick={() => copyToClipboard(LAYOUT_CODE['sidebar-content'], 'sidebar-content')}
                        >
                            {copiedCode === 'sidebar-content' ? 'Copied!' : 'Copy Code'}
                        </Button>
                        <Button 
                            variant='ghost' 
                            className='w-32'
                            onClick={() => openPreviewer('Sidebar + Main Content')}
                        >
                            Preview
                        </Button>
                        </Div>
                    </CardHeader>
                    <CardContent>
                        <Div className="flex overflow-hidden h-40 rounded-lg border">
                            <Div className="w-1/4 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Sidebar</Div>
                            <Div className="w-3/4 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Main Content</Div>
                        </Div>
                        <p className="mt-4 text-sm text-gray-500">Ideal for dashboards, admin panels, and content-rich applications.</p>
                    </CardContent>
                </Card>

                {/* Header + Content Layout */}
                <Card>
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle className='w-full'>Header + Content</CardTitle>
                        <Div className="flex *:m-1 w-auto">
                        <Button 
                            className='w-32'
                            onClick={() => copyToClipboard(LAYOUT_CODE['header-content'], 'header-content')}
                        >
                            {copiedCode === 'header-content' ? 'Copied!' : 'Copy Code'}
                        </Button>
                        <Button 
                            variant='ghost' 
                            className='w-32'
                            onClick={() => openPreviewer('Header + Content')}
                        >
                            Preview
                        </Button>
                        </Div>
                    </CardHeader>
                    <CardContent>
                        <Div className="flex flex-col overflow-hidden h-40 rounded-lg border">
                            <Div className="h-12 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Header</Div>
                            <Div className="flex-1 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Content</Div>
                        </Div>
                        <p className="mt-4 text-sm text-gray-500">A classic pattern for most web applications with navigation at the top.</p>
                    </CardContent>
                </Card>

                {/* Dashboard Layout */}
                <Card>
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle className='w-full'>Dashboard Layout</CardTitle>
                        <Div className="flex *:m-1 w-auto">
                        <Button 
                            className='w-32'
                            onClick={() => copyToClipboard(LAYOUT_CODE['dashboard'], 'dashboard')}
                        >
                            {copiedCode === 'dashboard' ? 'Copied!' : 'Copy Code'}
                        </Button>
                        <Button 
                            variant='ghost' 
                            className='w-32'
                            onClick={() => openPreviewer('Dashboard Layout')}
                        >
                            Preview
                        </Button>
                        </Div>
                    </CardHeader>
                    <CardContent>
                        <Div className="flex flex-col overflow-hidden h-40 rounded-lg border">
                            <Div className="h-10 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Header</Div>
                            <Div className="flex-1 flex">
                                <Div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Sidebar</Div>
                                <Div className="w-4/5 flex flex-wrap content-start p-1 bg-gray-300">
                                    <Div className="w-1/2 h-1/2 p-1">
                                        <Div className="h-full bg-white rounded flex items-center justify-center text-xs">Card 1</Div>
                                    </Div>
                                    <Div className="w-1/2 h-1/2 p-1">
                                        <Div className="h-full bg-white rounded flex items-center justify-center text-xs">Card 2</Div>
                                    </Div>
                                    <Div className="w-1/2 h-1/2 p-1">
                                        <Div className="h-full bg-white rounded flex items-center justify-center text-xs">Card 3</Div>
                                    </Div>
                                    <Div className="w-1/2 h-1/2 p-1">
                                        <Div className="h-full bg-white rounded flex items-center justify-center text-xs">Card 4</Div>
                                    </Div>
                                </Div>
                            </Div>
                        </Div>
                        <p className="mt-4 text-sm text-gray-500">Complete dashboard layout with header, sidebar, and card grid.</p>
                    </CardContent>
                </Card>
            </Div>

            <Div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Holy Grail Layout */}
                <Card>
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle className='w-full'>Holy Grail Layout</CardTitle>
                        <Div className="flex *:m-1 w-auto">
                        <Button 
                            className='w-32'
                            onClick={() => copyToClipboard(LAYOUT_CODE['holy-grail'], 'holy-grail')}
                        >
                            {copiedCode === 'holy-grail' ? 'Copied!' : 'Copy Code'}
                        </Button>
                        <Button 
                            variant='ghost' 
                            className='w-32'
                            onClick={() => openPreviewer('Holy Grail Layout')}
                        >
                            Preview
                        </Button>
                        </Div>
                    </CardHeader>
                    <CardContent>
                        <Div className="flex flex-col overflow-hidden h-40 rounded-lg border">
                            <Div className="h-8 flex items-center justify-center bg-gray-100 text-gray-700 font-medium text-sm">Header</Div>
                            <Div className="flex-1 flex">
                                <Div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium text-sm">Sidebar</Div>
                                <Div className="w-3/5 flex items-center justify-center bg-gray-300 text-gray-700 font-medium">Main</Div>
                                <Div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium text-sm">Aside</Div>
                            </Div>
                            <Div className="h-8 flex items-center justify-center bg-gray-100 text-gray-700 font-medium text-sm">Footer</Div>
                        </Div>
                        <p className="mt-4 text-sm text-gray-500">The classic holy grail layout with header, footer, and three columns.</p>
                    </CardContent>
                </Card>

                {/* Card Grid Layout */}
                <Card>
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle className='w-full'>Card Grid Layout</CardTitle>
                        <Div className="flex *:m-1 w-auto">
                        <Button 
                            className='w-32'
                            onClick={() => copyToClipboard(LAYOUT_CODE['card-grid'], 'card-grid')}
                        >
                            {copiedCode === 'card-grid' ? 'Copied!' : 'Copy Code'}
                        </Button>
                        <Button 
                            variant='ghost' 
                            className='w-32'
                            onClick={() => openPreviewer('Card Grid Layout')}
                        >
                            Preview
                        </Button>
                        </Div>
                    </CardHeader>
                    <CardContent>
                        <Div className="grid grid-cols-3 gap-2 h-40 rounded-lg border p-2 bg-gray-100">
                            {[...Array(6)].map((_, i) => (
                                <Div key={i} className="bg-white rounded-lg shadow flex items-center justify-center text-xs text-gray-700 font-medium">
                                    Card {i + 1}
                                </Div>
                            ))}
                        </Div>
                        <p className="mt-4 text-sm text-gray-500">Responsive grid layout for displaying cards, products, or gallery items.</p>
                    </CardContent>
                </Card>

                {/* Masonry Layout */}
                <Card>
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle className='w-full'>Masonry-Style Layout</CardTitle>
                        <Div className="flex *:m-1 w-auto">
                        <Button 
                            className='w-32'
                            onClick={() => copyToClipboard(LAYOUT_CODE['masonry'], 'masonry')}
                        >
                            {copiedCode === 'masonry' ? 'Copied!' : 'Copy Code'}
                        </Button>
                        <Button 
                            variant='ghost' 
                            className='w-32'
                            onClick={() => openPreviewer('Masonry-Style Layout')}
                        >
                            Preview
                        </Button>
                        </Div>
                    </CardHeader>
                    <CardContent>
                        <Div className="grid grid-cols-3 gap-2 h-40 rounded-lg border p-2 bg-gray-100">
                            <Div className="bg-white rounded-lg shadow flex items-center justify-center text-xs text-gray-700 font-medium row-span-2">
                                Tall Card
                            </Div>
                            <Div className="bg-white rounded-lg shadow flex items-center justify-center text-xs text-gray-700 font-medium">
                                Card 2
                            </Div>
                            <Div className="bg-white rounded-lg shadow flex items-center justify-center text-xs text-gray-700 font-medium">
                                Card 3
                            </Div>
                            <Div className="bg-white rounded-lg shadow flex items-center justify-center text-xs text-gray-700 font-medium col-span-2">
                                Wide Card
                            </Div>
                            <Div className="bg-white rounded-lg shadow flex items-center justify-center text-xs text-gray-700 font-medium">
                                Card 5
                            </Div>
                        </Div>
                        <p className="mt-4 text-sm text-gray-500">Irregular grid layout, ideal for galleries and portfolios.</p>
                    </CardContent>
                </Card>

                {/* Form Layout */}
                <Card>
                    <CardHeader className="flex justify-between items-center">
                        <CardTitle className='w-full'>Form Layout</CardTitle>
                        <Div className="flex *:m-1 w-auto">
                        <Button 
                            className='w-32'
                            onClick={() => copyToClipboard(LAYOUT_CODE['form'], 'form')}
                        >
                            {copiedCode === 'form' ? 'Copied!' : 'Copy Code'}
                        </Button>
                        <Button 
                            variant='ghost' 
                            className='w-32'
                            onClick={() => openPreviewer('Form Layout')}
                        >
                            Preview
                        </Button>
                        </Div>
                    </CardHeader>
                    <CardContent>
                        <form className="space-y-3">
                            <Input label="Name" placeholder="Enter name" type="text" />
                            <Input label="Email" placeholder="Enter email" type="email" />
                            <Div className="flex justify-end">
                                <Button type="button" variant="secondary" className="mr-2">Cancel</Button>
                                <Button type="submit">Submit</Button>
                            </Div>
                        </form>
                    </CardContent>
                </Card>
            </Div>

            {/* Mobile-First Layout */}
            <Card>
                <CardHeader className="flex justify-between items-center">
                    <CardTitle className='w-full'>Mobile-First Layout</CardTitle>
                    <Div className="flex *:m-1 w-auto">
                        <Button 
                            className='w-32'
                            onClick={() => copyToClipboard(LAYOUT_CODE['mobile-first'], 'mobile-first')}
                        >
                            {copiedCode === 'mobile-first' ? 'Copied!' : 'Copy Code'}
                        </Button>
                        <Button 
                            variant='ghost' 
                            className='w-32'
                            onClick={() => openPreviewer('Mobile-First Layout')}
                        >
                            Preview
                        </Button>
                    </Div>
                </CardHeader>
                <CardContent>
                    <Div className="h-64 overflow-hidden rounded-lg border flex flex-col md:flex-row">
                        <Div className="md:w-1/3 p-4 bg-gray-100">
                            <Avatar size="lg" variant="circle" className="mb-2" />
                            <Skeleton variant="text" width="75%" className="mb-2" />
                            <Skeleton variant="text" width="50%" />
                        </Div>
                        <Div className="flex-1 p-4 bg-white">
                            <Skeleton variant="rounded" height="1.25rem" width="100%" className="mb-4" />
                            <Div className="space-y-2">
                                <Skeleton variant="text" width="100%" />
                                <Skeleton variant="text" width="100%" />
                                <Skeleton variant="text" width="75%" />
                            </Div>
                            <Div className="mt-6 flex flex-col sm:flex-row sm:justify-end space-y-2 sm:space-y-0 sm:space-x-2">
                                <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
                                <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
                            </Div>
                        </Div>
                    </Div>
                    <p className="mt-4 text-sm text-gray-500">A responsive layout that adapts from mobile to desktop views.</p>
                </CardContent>
            </Card>

            {/* Layout Previewer */}
            {isOpen && (
                <LayoutPreviewer
                    isOpen={isOpen}
                    onClose={closePreviewer}
                    title={activeLayout || 'Layout Preview'}
                >
                    <div className="p-6">
                        <div className="mb-6">
                            <h3 className="text-lg font-medium text-gray-900 mb-2">Preview</h3>
                            <p className="text-sm text-gray-500">This is a full-screen preview of the selected layout pattern.</p>
                        </div>
                        
                        <div className="border rounded-lg overflow-hidden h-[calc(100vh-240px)]">
                            {activeLayout === 'Split Screen Layout' && (
                                <div className="flex h-full">
                                    <div className="w-1/2 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Left Panel</div>
                                    <div className="w-1/2 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Right Panel</div>
                                </div>
                            )}
                            
                            {activeLayout === 'Sidebar + Main Content' && (
                                <div className="flex h-full">
                                    <div className="w-1/4 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Sidebar</div>
                                    <div className="w-3/4 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Main Content</div>
                                </div>
                            )}
                            
                            {activeLayout === 'Header + Content' && (
                                <div className="flex flex-col h-full">
                                    <div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Header</div>
                                    <div className="flex-1 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Content</div>
                                </div>
                            )}
                            
                            {activeLayout === 'Dashboard Layout' && (
                                <div className="flex flex-col h-full">
                                    <div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Header</div>
                                    <div className="flex-1 flex">
                                        <div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Sidebar</div>
                                        <div className="w-4/5 grid grid-cols-2 gap-4 p-4 bg-gray-300">
                                            <div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 1</div>
                                            <div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 2</div>
                                            <div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 3</div>
                                            <div className="bg-white rounded shadow p-4 flex items-center justify-center">Card 4</div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            {activeLayout === 'Holy Grail Layout' && (
                                <div className="flex flex-col h-full">
                                    <div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Header</div>
                                    <div className="flex-1 flex">
                                        <div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Sidebar</div>
                                        <div className="w-3/5 flex items-center justify-center bg-gray-300 text-gray-700 font-medium">Main Content</div>
                                        <div className="w-1/5 flex items-center justify-center bg-gray-200 text-gray-700 font-medium">Aside</div>
                                    </div>
                                    <div className="h-16 flex items-center justify-center bg-gray-100 text-gray-700 font-medium">Footer</div>
                                </div>
                            )}
                            
                            {activeLayout === 'Card Grid Layout' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 p-4 h-full bg-gray-100">
                                    {Array.from({ length: 6 }).map((_, i) => (
                                        <div key={i} className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
                                            Card {i + 1}
                                        </div>
                                    ))}
                                </div>
                            )}
                            
                            {activeLayout === 'Masonry-Style Layout' && (
                                <div className="grid grid-cols-3 gap-4 p-4 h-full bg-gray-100">
                                    <div className="bg-white rounded-lg shadow p-4 flex items-center justify-center row-span-2">
                                        Tall Card
                                    </div>
                                    <div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
                                        Card 2
                                    </div>
                                    <div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
                                        Card 3
                                    </div>
                                    <div className="bg-white rounded-lg shadow p-4 flex items-center justify-center col-span-2">
                                        Wide Card
                                    </div>
                                    <div className="bg-white rounded-lg shadow p-4 flex items-center justify-center">
                                        Card 5
                                    </div>
                                </div>
                            )}
                            
                            {activeLayout === 'Form Layout' && (
                                <div className="p-6 h-full flex items-center justify-center bg-gray-100">
                                    <form className="max-w-md w-full bg-white rounded-lg shadow p-6">
                                        <div className="space-y-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                                <input 
                                                    type="text" 
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                                    placeholder="Enter your name"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                                <input 
                                                    type="email" 
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                                    placeholder="Enter your email"
                                                />
                                            </div>
                                            <div className="flex justify-end space-x-2 pt-4">
                                                <button 
                                                    type="button" 
                                                    className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
                                                >
                                                    Cancel
                                                </button>
                                                <button 
                                                    type="button" 
                                                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                                >
                                                    Submit
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            )}
                            
                            {activeLayout === 'Mobile-First Layout' && (
                                <div className="flex flex-col md:flex-row h-full">
                                    <div className="md:w-1/3 p-4 bg-gray-100">
                                        <Avatar size="lg" variant="circle" className="mb-2" />
                                        <Skeleton variant="text" width="75%" className="mb-2" />
                                        <Skeleton variant="text" width="50%" />
                                    </div>
                                    <div className="flex-1 p-4 bg-white">
                                        <Skeleton variant="rounded" height="1.5rem" width="100%" className="mb-4" />
                                        <div className="space-y-2">
                                            <Skeleton variant="text" width="100%" />
                                            <Skeleton variant="text" width="100%" />
                                            <Skeleton variant="text" width="75%" />
                                        </div>
                                        <div className="mt-6 flex flex-col sm:flex-row sm:justify-end space-y-2 sm:space-y-0 sm:space-x-2">
                                            <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
                                            <Skeleton variant="rounded" height="2rem" width="100%" className="sm:w-24" />
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </LayoutPreviewer>
            )}
        </Div>
    )
}

