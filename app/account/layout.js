// Layout.js
import SideNavigation from "@/app/_components/SideNavigation";

export default function layout({children}) {
  return (
    <div className="flex flex-col lg:grid lg:grid-cols-[16rem_1fr] h-full gap-4 sm:gap-6 lg:gap-12">
      <SideNavigation/>
      <div className="py-1 px-4 sm:px-6 lg:px-0">{children}</div>
    </div>
  );
}