// import Dashboard from "../../components/Dashboard";
import SideBar from "../../components/SideBar";

 

const DashboardMain = ( {children}) => {
  return (
    <div className="min-h-screen flex flex-row">
      <SideBar/>
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
};

export default DashboardMain;
