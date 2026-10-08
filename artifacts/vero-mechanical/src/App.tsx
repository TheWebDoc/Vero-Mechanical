import { type ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import Home from '@/pages/home';
import { ServicePage } from '@/pages/service-page';
import Blog from '@/pages/blog';
import FurnaceRepairCalgary from '@/pages/furnace-repair-calgary';
import BlogGuide from '@/pages/blog-guide';
import Contact from '@/pages/contact';
import Reviews from '@/pages/reviews';
import ServiceAreaPage from '@/pages/service-area-page';
import NotFound from '@/pages/not-found';
import {
  Route,
  Redirect,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

function Router() {
  return (
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/service/:category/:subservice" component={ServicePage} />
        <Route path="/service/:category" component={ServicePage} />
        <Route path="/blog" component={Blog} />
        <Route path="/blog/furnace-repair-calgary" component={FurnaceRepairCalgary} />
        <Route path="/blog/furnace-tune-up-calgary-winter">
          <Redirect to="/blog/furnace-maintenance-calgary" replace />
        </Route>
        <Route path="/blog/whole-home-humidifier-calgary">
          <Redirect to="/blog/humidifiers-calgary" replace />
        </Route>
        <Route path="/blog/:slug" component={BlogGuide} />
        <Route path="/contact" component={Contact} />
        <Route path="/reviews" component={Reviews} />
        <Route path="/service-areas/:area" component={ServiceAreaPage} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App({ ssrPath }: { ssrPath?: string }) {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')} ssrPath={ssrPath}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
