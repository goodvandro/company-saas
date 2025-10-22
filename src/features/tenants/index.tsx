import { getRouteApi } from "@tanstack/react-router";
import { ConfigDrawer } from "@/components/config-drawer";
import { Header } from "@/components/layout/header";
import { Main } from "@/components/layout/main";
import { ProfileDropdown } from "@/components/profile-dropdown";
import { Search } from "@/components/search";
import { ThemeSwitch } from "@/components/theme-switch";
import { TenantsTable } from "./components/tenants-table";
import { tenants } from "../onboarding/data/tenants";

const route = getRouteApi("/_authenticated/tenants/");

export function Tenants() {
  const search = route.useSearch();
  const navigate = route.useNavigate();

  return (
    <>
      <Header fixed>
        <Search />
        <div className="ms-auto flex items-center space-x-4">
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main className="flex flex-1 flex-col gap-4 sm:gap-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">
              Tenant Management
            </h2>
            <p className="text-muted-foreground">
              View and manage all company tenants
            </p>
          </div>
        </div>
        <TenantsTable data={tenants} search={search} navigate={navigate} />
      </Main>
    </>
  );
}
