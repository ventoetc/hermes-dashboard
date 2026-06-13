import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport } from '@/components/ui/sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption } from '@/components/ui/table';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from '@/components/ui/sheet';
import { Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter, DrawerTrigger, DrawerClose } from '@/components/ui/drawer';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { LogOut, ChevronLeft, AlertCircle, CheckCircle, Info, HelpCircle } from 'lucide-react';

const navigate = useNavigate();

export function Showcase() {
  const [toastCount, setToastCount] = useState(0);
  const [progressValue, setProgressValue] = useState(30);
  const [sliderValue, setSliderValue] = useState([50]);
  const [switchChecked, setSwitchChecked] = useState(true);
  const [checkboxChecked, setCheckboxChecked] = useState(false);
  const [radioValue, setRadioValue] = useState('option1');
  const [selectValue, setSelectValue] = useState('react');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const showToast = (type: 'default' | 'success' | 'error' | 'info' | 'warning' = 'default') => {
    const messages = {
      default: 'This is a default toast notification',
      success: 'Operation completed successfully!',
      error: 'Something went wrong. Please try again.',
      info: 'Here is some important information',
      warning: 'Please review this warning carefully'
    };
    toast[type](messages[type], {
      description: `Toast #${++toastCount} - ${new Date().toLocaleTimeString()}`
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card/50 backdrop-blur sticky top-0 z-50">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="font-bold text-lg">shadcn/ui Showcase</h1>
              <p className="text-sm text-muted-foreground">Component examples for Hermes Dashboard</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </header>

      <main className="container py-8 px-4">
        <Tabs defaultValue="buttons" className="w-full">
          <TabsList className="grid w-full grid-cols-4 md:grid-cols-8">
            <TabsTrigger value="buttons">Buttons</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
            <TabsTrigger value="data">Data Display</TabsTrigger>
            <TabsTrigger value="feedback">Feedback</TabsTrigger>
            <TabsTrigger value="navigation">Navigation</TabsTrigger>
            <TabsTrigger value="overlay">Overlay</TabsTrigger>
            <TabsTrigger value="advanced">Advanced</TabsTrigger>
            <TabsTrigger value="layout">Layout</TabsTrigger>
          </TabsList>

          <ScrollArea className="h-[calc(100vh-280px)] pt-6">
            <TabsContent value="buttons" className="space-y-8">
              <Section title="Button Variants" description="Different button styles for different purposes">
                <div className="flex flex-wrap gap-4">
                  <Button>Default</Button>
                  <Button variant="destructive">Destructive</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="link">Link</Button>
                </div>
              </Section>

              <Section title="Button Sizes" description="Buttons in different sizes">
                <div className="flex items-center gap-4">
                  <Button size="sm">Small</Button>
                  <Button>Default</Button>
                  <Button size="lg">Large</Button>
                  <Button size="icon"><Plus className="h-4 w-4" /></Button>
                </div>
              </Section>

              <Section title="Loading & Disabled States">
                <div className="flex items-center gap-4">
                  <Button disabled>Disabled</Button>
                  <Button disabled variant="outline">Disabled Outline</Button>
                </div>
              </Section>
            </TabsContent>

            <TabsContent value="forms" className="space-y-8">
              <Section title="Input Fields" description="Text inputs with labels">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input id="password" type="password" placeholder="••••••••" />
                  </div>
                </div>
              </Section>

              <Section title="Textarea" description="Multi-line text input">
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea id="bio" placeholder="Tell us about yourself..." rows={4} />
                </div>
              </Section>

              <Section title="Select / Dropdown" description="Styled select component">
                <Select value={selectValue} onValueChange={setSelectValue}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Select framework" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="react">React</SelectItem>
                    <SelectItem value="vue">Vue</SelectItem>
                    <SelectItem value="svelte">Svelte</SelectItem>
                    <SelectItem value="solid">Solid</SelectItem>
                  </SelectContent>
                </Select>
              </Section>

              <Section title="Checkbox" description="Checkbox inputs">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="terms"
                    checked={checkboxChecked}
                    onCheckedChange={setCheckboxChecked}
                  />
                  <Label htmlFor="terms">Accept terms and conditions</Label>
                </div>
              </Section>

              <Section title="Radio Group" description="Mutually exclusive options">
                <RadioGroup value={radioValue} onValueChange={setRadioValue}>
                  <div className="flex items-center space-x-4">
                    <RadioGroupItem value="option1" id="option1" />
                    <Label htmlFor="option1">Option One</Label>
                    <RadioGroupItem value="option2" id="option2" />
                    <Label htmlFor="option2">Option Two</Label>
                    <RadioGroupItem value="option3" id="option3" />
                    <Label htmlFor="option3">Option Three</Label>
                  </div>
                </RadioGroup>
              </Section>

              <Section title="Switch" description="Toggle switch">
                <div className="flex items-center space-x-3">
                  <Switch
                    id="notifications"
                    checked={switchChecked}
                    onCheckedChange={setSwitchChecked}
                  />
                  <Label htmlFor="notifications">Enable notifications</Label>
                </div>
              </Section>

              <Section title="Slider" description="Range slider">
                <div className="w-[300px]">
                  <Slider
                    value={sliderValue}
                    onValueChange={setSliderValue}
                    max={100}
                    step={1}
                  />
                  <p className="text-sm text-muted-foreground mt-1">Value: {sliderValue[0]}</p>
                </div>
              </Section>
            </TabsContent>

            <TabsContent value="data" className="space-y-8">
              <Section title="Table" description="Data table with sorting">
                <Table>
                  <TableCaption>Recent sessions</TableCaption>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Size</TableHead>
                      <TableHead>Modified</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>session_001.jsonl</TableCell>
                      <TableCell><Badge variant="default">Active</Badge></TableCell>
                      <TableCell>2.4 MB</TableCell>
                      <TableCell>2 hours ago</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>session_002.jsonl</TableCell>
                      <TableCell><Badge variant="secondary">Archived</Badge></TableCell>
                      <TableCell>1.8 MB</TableCell>
                      <TableCell>1 day ago</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>session_003.jsonl</TableCell>
                      <TableCell><Badge variant="outline">Draft</Badge></TableCell>
                      <TableCell>512 KB</TableCell>
                      <TableCell>3 days ago</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Section>

              <Section title="Badges" description="Status indicators">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="default">Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="success">Success</Badge>
                  <Badge variant="warning">Warning</Badge>
                </div>
              </Section>

              <Section title="Avatar" description="User avatars with fallbacks">
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src="https://github.com/shadcn.png" alt="shadcn" />
                    <AvatarFallback>SC</AvatarFallback>
                  </Avatar>
                  <Avatar>
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-16 w-16">
                    <AvatarFallback>LG</AvatarFallback>
                  </Avatar>
                </div>
              </Section>

              <Section title="Progress" description="Progress indicators">
                <div className="w-[300px]">
                  <Progress value={progressValue} className="h-3" />
                  <p className="text-sm text-muted-foreground mt-1">{progressValue}% complete</p>
                </div>
              </Section>
            </TabsContent>

            <TabsContent value="feedback" className="space-y-8">
              <Section title="Toast Notifications" description="Sonner toast examples">
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => showToast('default')}>Default</Button>
                  <Button variant="outline" onClick={() => showToast('success')}>Success</Button>
                  <Button variant="destructive" onClick={() => showToast('error')}>Error</Button>
                  <Button variant="secondary" onClick={() => showToast('info')}>Info</Button>
                  <Button variant="outline" onClick={() => showToast('warning')}>Warning</Button>
                  <Button variant="ghost" onClick={() => toast.dismiss()}>Dismiss All</Button>
                </div>
                <ToastViewport />
              </Section>

              <Section title="Alerts" description="Important messages">
                <div className="grid gap-4 sm:grid-cols-2">
                  <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertTitle>Success</AlertTitle>
                    <AlertDescription>Your changes have been saved successfully.</AlertDescription>
                  </Alert>
                  <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>Something went wrong. Please try again.</AlertDescription>
                  </Alert>
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertTitle>Info</AlertTitle>
                    <AlertDescription>This is an informational message.</AlertDescription>
                  </Alert>
                </div>
              </Section>
            </TabsContent>

            <TabsContent value="navigation" className="space-y-8">
              <Section title="Tabs" description="Tabbed navigation">
                <Tabs defaultValue="account" className="w-full">
                  <TabsList>
                    <TabsTrigger value="account">Account</TabsTrigger>
                    <TabsTrigger value="password">Password</TabsTrigger>
                    <TabsTrigger value="notifications">Notifications</TabsTrigger>
                  </TabsList>
                  <TabsContent value="account" className="pt-4">Account settings content</TabsContent>
                  <TabsContent value="password" className="pt-4">Password settings content</TabsContent>
                  <TabsContent value="notifications" className="pt-4">Notification settings content</TabsContent>
                </Tabs>
              </Section>

              <Section title="Dropdown Menu" description="Context menus">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline">Open Menu</Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuItem>Profile</DropdownMenuItem>
                    <DropdownMenuItem>Settings</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-red-600 focus:text-red-600">Log out</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </Section>

              <Section title="Breadcrumb" description="Navigation breadcrumbs">
                <nav className="flex items-center gap-1 text-sm">
                  <a href="#" className="text-muted-foreground hover:text-foreground">Home</a>
                  <ChevronLeft className="h-3 w-3 text-muted-foreground" />
                  <a href="#" className="text-muted-foreground hover:text-foreground">Dashboard</a>
                  <ChevronLeft className="h-3 w-3 text-muted-foreground" />
                  <span className="text-foreground font-medium">Settings</span>
                </nav>
              </Section>
            </TabsContent>

            <TabsContent value="overlay" className="space-y-8">
              <Section title="Dialog" description="Modal dialog">
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>Open Dialog</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Confirm Action</DialogTitle>
                    </DialogHeader>
                    <p className="py-4">Are you sure you want to proceed? This action cannot be undone.</p>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
                      <Button variant="destructive" onClick={() => setDialogOpen(false)}>Confirm</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </Section>

              <Section title="Sheet" description="Slide-out panel from edge">
                <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
                  <SheetTrigger asChild>
                    <Button>Open Sheet</Button>
                  </SheetTrigger>
                  <SheetContent className="w-96">
                    <SheetHeader>
                      <SheetTitle>Sheet Title</SheetTitle>
                    </SheetHeader>
                    <p className="py-4">This content slides in from the right edge.</p>
                    <SheetFooter>
                      <Button variant="outline" onClick={() => setSheetOpen(false)}>Close</Button>
                    </SheetFooter>
                  </SheetContent>
                </Sheet>
              </Section>

              <Section title="Drawer" description="Larger slide-out panel">
                <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} direction="right">
                  <DrawerTrigger asChild>
                    <Button>Open Drawer</Button>
                  </DrawerTrigger>
                  <DrawerContent className="w-[400px]">
                    <DrawerHeader>
                      <DrawerTitle>Drawer Title</DrawerTitle>
                    </DrawerHeader>
                    <DrawerClose className="absolute right-4 top-4">
                      <Button variant="ghost" size="icon" onClick={() => setDrawerOpen(false)}>
                        <ChevronLeft className="h-4 w-4 rotate-180" />
                      </Button>
                    </DrawerClose>
                    <p className="py-4">Drawer content goes here. Can contain forms, lists, etc.</p>
                    <DrawerFooter>
                      <Button variant="outline" onClick={() => setDrawerOpen(false)}>Cancel</Button>
                      <Button onClick={() => setDrawerOpen(false)}>Save</Button>
                    </DrawerFooter>
                  </DrawerContent>
                </Drawer>
              </Section>

              <Section title="Popover" description="Floating content">
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline">Open Popover</Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-64" sideOffset={5}>
                    <p className="text-sm">This is a popover. It can contain any content.</p>
                  </PopoverContent>
                </Popover>
              </Section>

              <Section title="Hover Card" description="Content on hover">
                <HoverCard>
                  <HoverCardTrigger asChild>
                    <Button variant="ghost">Hover me</Button>
                  </HoverCardTrigger>
                  <HoverCardContent className="w-64">
                    <p className="text-sm">This appears when you hover over the trigger.</p>
                  </HoverCardContent>
                </HoverCard>
              </Section>

              <Section title="Tooltip" description="Hover hints">
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline">Hover for tooltip</Button>
                    </TooltipTrigger>
                    <TooltipContent side="top" align="center">
                      <p>This is a tooltip</p>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </Section>
            </TabsContent>

            <TabsContent value="advanced" className="space-y-8">
              <Section title="Accordion" description="Collapsible sections">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>What is Hermes?</AccordionTrigger>
                    <AccordionContent>Hermes is an AI agent framework by Nous Research.</AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-2">
                    <AccordionTrigger>How does memory work?</AccordionTrigger>
                    <AccordionContent>Hermes uses persistent memory across sessions via SOUL.md, MEMORY.md, and USER.md files.</AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="item-3">
                    <AccordionTrigger>Can I use local models?</AccordionTrigger>
                    <AccordionContent>Yes, Hermes supports Ollama and other local model providers.</AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Section>

              <Section title="Collapsible" description="Simple collapsible content">
                <Collapsible>
                  <CollapsibleTrigger className="w-full">Show more details</CollapsibleTrigger>
                  <CollapsibleContent>
                    <p className="pt-4 text-sm text-muted-foreground">This content can be expanded or collapsed by clicking the trigger above.</p>
                  </CollapsibleContent>
                </Collapsible>
              </Section>

              <Section title="Scroll Area" description="Styled scrollbars">
                <ScrollArea className="h-48 w-full rounded-md border p-4">
                  <div className="space-y-2">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <div key={i} className="p-3 bg-accent rounded">
                        Scrollable item {i + 1} - This content demonstrates the custom scrollbar styling
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </Section>

              <Section title="Separator" description="Visual dividers">
                <div className="space-y-4">
                  <div>Content above</div>
                  <Separator />
                  <div>Content below</div>
                  <Separator orientation="vertical" className="h-8 mx-4" />
                  <div>Content beside</div>
                </div>
              </Section>
            </TabsContent>

            <TabsContent value="layout" className="space-y-8">
              <Section title="Card" description="Container component">
                <Card className="w-[350px]">
                  <CardHeader>
                    <CardTitle>Card Title</CardTitle>
                    <CardDescription>This is a card component with header, content, and footer</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Card content goes here. Can contain any components.</p>
                  </CardContent>
                  <CardFooter className="flex justify-end gap-2">
                    <Button variant="outline" size="sm">Cancel</Button>
                    <Button size="sm">Save</Button>
                  </CardFooter>
                </Card>
              </Section>
            </TabsContent>
          </ScrollArea>
        </Tabs>
      </main>

      <ToastProvider>
        <Toaster position="top-right" toastOptions={{ classNames: { toast: 'bg-card' } }} />
      </ToastProvider>
    </div>
  );
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold">{title}</h3>
        {description && <p className="text-sm text-muted-foreground">{description}</p>}
      </div>
      <Card>
        <CardContent className="pt-6">{children}</CardContent>
      </Card>
    </div>
  );
}