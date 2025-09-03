import Link from "next/link";
import {
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenu,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Logout } from "@/lib/api/auth";
import { useRouter } from "next/navigation";
import { useUser } from "@/lib/context/userContext";

export function Navigation() {
  const { user } = useUser();
  const router = useRouter();

  const handleLogout = async () => {
    const data = await Logout();
    router.push("/login");
  };
  return (
    <nav className="w-full border-b p-2 justify-between flex">
      <div>
        <h1 className="p-2 text-lg">
          <span className="font-bold">Hello!</span>
          <span> {user?.email}</span>
        </h1>
      </div>
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link href="/">Home</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
              asChild
              className={navigationMenuTriggerStyle()}
            >
              <Link href="/my-posts">My Posts</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink
              className={navigationMenuTriggerStyle()}
              asChild
            >
              <div
                onClick={handleLogout}
                className={navigationMenuTriggerStyle()}
              >
                Logout
              </div>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  );
}
