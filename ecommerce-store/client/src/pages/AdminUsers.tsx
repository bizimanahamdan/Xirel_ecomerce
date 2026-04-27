import { Link } from "wouter";
import { trpc } from "@/lib/trpc";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { useAuth } from "@/_core/hooks/useAuth";

export default function AdminUsers() {
  const { user, logout } = useAuth();
  const { data: users, refetch } = trpc.users.list.useQuery();

  const updateRoleMutation = trpc.users.updateRole.useMutation({
    onSuccess: () => {
      toast.success("User role updated");
      refetch();
    },
    onError: (error) => {
      toast.error("Failed to update user role", {
        description: error.message,
      });
    },
  });

  const handleRoleChange = (userId: number, newRole: string) => {
    updateRoleMutation.mutate({
      id: userId,
      role: newRole as "user" | "admin",
    });
  };

  if (user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-bold mb-4">Access Denied</h1>
          <Link href="/">
            <a className="btn-primary inline-block">Go Home</a>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="container flex items-center justify-between h-16">
          <Link href="/">
            <a className="text-2xl font-bold gradient-text cursor-pointer">
              LuxeShop Admin
            </a>
          </Link>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-foreground hover:text-accent-rose transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </nav>

      {/* Sidebar Navigation */}
      <div className="flex">
        <div className="w-64 bg-white border-r border-border min-h-screen p-6 sticky top-16">
          <nav className="space-y-2">
            <Link href="/admin">
              <a className="block px-4 py-2 rounded-lg hover:bg-secondary transition-colors">
                Dashboard
              </a>
            </Link>
            <Link href="/admin/products">
              <a className="block px-4 py-2 rounded-lg hover:bg-secondary transition-colors">
                Products
              </a>
            </Link>
            <Link href="/admin/orders">
              <a className="block px-4 py-2 rounded-lg hover:bg-secondary transition-colors">
                Orders
              </a>
            </Link>
            <Link href="/admin/users">
              <a className="block px-4 py-2 rounded-lg bg-accent-rose text-white font-medium">
                Users
              </a>
            </Link>
            <Link href="/admin/payment-settings">
              <a className="block px-4 py-2 rounded-lg hover:bg-secondary transition-colors">
                Payment Settings
              </a>
            </Link>
          </nav>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Users</h1>
            <p className="text-muted-foreground">
              Manage user accounts and roles
            </p>
          </div>

          <Card className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-border">
                  <tr>
                    <th className="text-left py-3 px-4 font-semibold">Name</th>
                    <th className="text-left py-3 px-4 font-semibold">Email</th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Login Method
                    </th>
                    <th className="text-left py-3 px-4 font-semibold">Role</th>
                    <th className="text-left py-3 px-4 font-semibold">
                      Joined
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {users?.map((u) => (
                    <tr key={u.id} className="border-b border-border hover:bg-secondary">
                      <td className="py-3 px-4 font-medium">{u.name || "N/A"}</td>
                      <td className="py-3 px-4">{u.email || "N/A"}</td>
                      <td className="py-3 px-4 text-muted-foreground">
                        {u.loginMethod || "N/A"}
                      </td>
                      <td className="py-3 px-4">
                        <Select
                          value={u.role}
                          onValueChange={(value) =>
                            handleRoleChange(u.id, value)
                          }
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="user">User</SelectItem>
                            <SelectItem value="admin">Admin</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="py-3 px-4">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
