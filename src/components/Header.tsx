import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ShoppingCart, Search, Menu, User, MapPin, LogOut, Package, Settings, Heart } from 'lucide-react';
import { useCart } from '@/hooks/useCart';
import { useAuth } from '@/contexts/AuthContext';
import { Orders } from '@/components/Orders';
import { Link } from 'react-router-dom';
import { toast } from '@/hooks/use-toast';

interface HeaderProps {
  onCartClick: () => void;
  onCategoryFilter: (category: string) => void;
  onSearch: (query: string) => void;
}

export const Header = ({ onCartClick, onCategoryFilter, onSearch }: HeaderProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const { getTotalItems } = useCart();
  const { user, signOut } = useAuth();
  
  const totalItems = getTotalItems();

  const handleSignOut = async () => {
    await signOut();
    toast({
      title: "Signed out",
      description: "You have been successfully signed out",
    });
  };

  const handleSearch = () => {
    const query = searchQuery.trim();
    onSearch(query);
    if (query) {
      toast({
        title: "Search",
        description: `Searching for "${query}"`,
      });
    }
  };

  const handleSearchKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const categories = [
    'All', 'Electronics', 'Computers', 'Wearables', 'Photography', 'Mobile', 'Gaming'
  ];

  return (
    <header className="sticky top-0 z-50 bg-amazon-blue shadow-card">
      <div className="container mx-auto px-4">
        {/* Top header */}
        <div className="flex items-center justify-between py-3">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" className="text-white hover:bg-amazon-blue-dark">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80">
                <SheetHeader>
                  <SheetTitle>Browse Categories</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => onCategoryFilter(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
            <h1 className="text-2xl font-bold text-white">ShopZone</h1>
          </div>

          {/* Location */}
          <div className="hidden md:flex items-center text-white">
            <MapPin className="h-4 w-4 mr-1" />
            <div className="text-sm">
              <div className="text-xs text-gray-300">Deliver to</div>
              <div className="font-semibold">Nainital, Uttarakhand</div>
            </div>
          </div>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl mx-4">
            <div className="relative flex">
              <Input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleSearchKeyPress}
                className="rounded-r-none border-0 focus:ring-2 focus:ring-primary h-10"
              />
              <Button 
                variant="default" 
                onClick={handleSearch}
                className="rounded-l-none bg-primary hover:bg-primary/90 h-10 px-4"
              >
                <Search className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                {/* Account */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="text-white hover:bg-amazon-blue-dark hidden md:flex flex-col items-start p-2">
                      <span className="text-xs">Hello, {user.email?.split('@')[0]}</span>
                      <span className="text-sm font-semibold flex items-center">
                        <User className="h-4 w-4 mr-1" />
                        Account & Lists
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuGroup>
                      <DropdownMenuItem>
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Heart className="mr-2 h-4 w-4" />
                        <span>Wishlist</span>
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sign out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* Orders */}
                <Sheet open={isOrdersOpen} onOpenChange={setIsOrdersOpen}>
                  <SheetTrigger asChild>
                    <Button variant="ghost" className="text-white hover:bg-amazon-blue-dark hidden md:flex flex-col items-start p-2">
                      <span className="text-xs">Returns</span>
                      <span className="text-sm font-semibold flex items-center">
                        <Package className="h-4 w-4 mr-1" />
                        & Orders
                      </span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent className="w-full sm:max-w-md">
                    <SheetHeader>
                      <SheetTitle className="flex items-center gap-2">
                        <Package className="h-5 w-5" />
                        Your Orders
                      </SheetTitle>
                    </SheetHeader>
                    <div className="mt-6">
                      <Orders />
                    </div>
                  </SheetContent>
                </Sheet>

                {/* Cart */}
                <Button 
                  variant="ghost" 
                  onClick={onCartClick}
                  className="text-white hover:bg-amazon-blue-dark relative p-2"
                >
                  <div className="flex items-center">
                    <div className="relative">
                      <ShoppingCart className="h-6 w-6" />
                      {totalItems > 0 && (
                        <Badge className="absolute -top-2 -right-2 bg-primary text-white min-w-[20px] h-5 flex items-center justify-center p-0 text-xs">
                          {totalItems}
                        </Badge>
                      )}
                    </div>
                    <span className="ml-2 font-semibold hidden sm:block">Cart</span>
                  </div>
                </Button>

                {/* Sign Out - Mobile Only */}
                <Button 
                  variant="ghost" 
                  onClick={handleSignOut}
                  className="text-white hover:bg-amazon-blue-dark p-2 md:hidden"
                >
                  <LogOut className="h-5 w-5" />
                </Button>
              </>
            ) : (
              <Button asChild variant="ghost" className="text-white hover:bg-amazon-blue-dark">
                <Link to="/auth">Sign In</Link>
              </Button>
            )}
          </div>
        </div>

        {/* Category navigation */}
        <div className="border-t border-amazon-blue-dark py-2">
          <div className="flex items-center space-x-6 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category}
                variant="ghost"
                size="sm"
                onClick={() => onCategoryFilter(category)}
                className="text-white hover:bg-amazon-blue-dark whitespace-nowrap text-sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};