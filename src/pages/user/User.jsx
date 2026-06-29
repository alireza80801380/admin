import UserTable from "./UserTable";


const User = () => {
  return (
    <div id="manage_user_section" className="manage_user_section main_section">
      <h4 className="text-center my-3">مدیریت کاربران</h4>
      <div className="row justify-content-between">
      </div>
      <UserTable />
    </div>
  );
};

export default User;
