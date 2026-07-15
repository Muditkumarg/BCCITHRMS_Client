import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useState, useEffect, useLayoutEffect } from "react";
import axios from "axios";

export default function Employees() {
  let [empData, setEmpData] = useState({});
  let [openModal, setOpenModal] = useState(false);
  let [openEditModal, setOpenEditModal] = useState(false);
  let [openAccountModal, setOpenAccountModal] = useState(false);
  let [empFormData, setEmpFormData] = useState([{}]);
  let [error, setError] = useState({});
  let [accountData, setAccountData] = useState({});
  let [accountError, setAccountError] = useState({});
  let [filterData, setFilterData] = useState([{}]);
  let [editData, setEditData] = useState({});
  let [selectedEmployee, setSelectedEmployee] = useState(null);
  let [isDelete, setIsDelete] = useState();

  let handleChange = (e) => {
    let { name, value } = e.target;

    setEmpData({ ...empData, [name]: value });
  };

  let handleValidate = (empData) => {
    let formError = {};
    if (!empData.empId) {
      formError.empId = "Emp Id is required";
    } else if (!empData.empName) {
      formError.empName = "Emp Name is required";
    } else if (!empData.empEmail) {
      formError.empEmail = "Emp Email is required";
    } else if (!empData.empPhone) {
      formError.empPhone = "Emp phone is required";
    } else if (!empData.empAddress) {
      formError.empAddress = "Emp Address  is required";
    } else if (!empData.empDateOfBirth) {
      formError.empDateOfBirth = "Emp DOB  is required";
    } else if (!empData.empDateOfJoinig) {
      formError.empDateOfJoinig = "Emp date of joining is required";
    } else if (!empData.empDepartment) {
      formError.empDepartment = "Emp department  is required";
    } else if (!empData.empDesignation) {
      formError.empDesignation = "Emp Address  is required";
    } else {
      axios
        .post("http://localhost:5000/api/post/employee", empData)
        .then((res) => {
          let { success, message } = res.data;
          if (success) {
            alert(message);
            setOpenModal(false);
          }
        })
        .catch((err) => {
          let { success, message } = err.response.data;
          if (success === false) {
            alert(message);
            setOpenModal(false);
          }
        });
      console.log("Api data", empData);
    }
    setError(formError);
  };

  let handleClick = () => {
    handleValidate(empData);
  };

  useLayoutEffect(() => {
    axios
      .get("http://localhost:5000/api/get/employee")
      .then((res) => {
        let { data } = res.data;
        setEmpFormData(data);
      })
      .catch((err) => {
        console.log(err.response.data);
      });
  }, [empData, openModal, isDelete]);

  let handleEditChange = (e) => {
    let { name, value } = e.target;
    setEditData({ ...filterData[0], [name]: value });
  };

  let handleOpenAccountModal = (item) => {
    setSelectedEmployee(item);
    setAccountData({
      name: item.empName,
      email: item.empEmail,
      password: "",
      confirmPassword: "",
      role: "employee",
    });
    setAccountError({});
    setOpenAccountModal(true);
  };

  let handleAccountChange = (e) => {
    let { name, value } = e.target;
    setAccountData({ ...accountData, [name]: value });
  };

  console.log("Account Data", accountData);

  let handleAccountCreate = () => {
    let formError = {};

    if (!accountData.password) {
      formError.password = "Password is required";
    }
    if (!accountData.confirmPassword) {
      formError.confirmPassword = "Confirm password is required";
    }
    if (
      accountData.password &&
      accountData.confirmPassword &&
      accountData.password !== accountData.confirmPassword
    ) {
      formError.confirmPassword = "Passwords do not match";
    }

    setAccountError(formError);
    if (Object.keys(formError).length > 0) return;

    axios
      .post("http://localhost:5000/api/signup", accountData)
      .then((res) => {
        let { success, message } = res.data;
        if (success) {
          alert(message || "Employee account created successfully");
          setOpenAccountModal(false);
        }
      })
      .catch((err) => {
        let message =
          err?.response?.data?.message || "Failed to create account";
        alert(message);
      });
  };

  let handleEditClick = () => {
    let id = editData._id;

    axios
      .put(`http://localhost:5000/api/update/byid/${id}`, editData)
      .then((res) => {
        let { success, message } = res.data;
        if (success) {
          alert(message);
        }
      })
      .catch((err) => {
        let { message } = err.response.data;
        alert(message);
      });
  };

  let handleDelete = (_id) => {
    axios
      .delete(`http://localhost:5000/api/delete/byid/${_id}`)
      .then((res) => {
        let { success, message } = res.data;
        if (success) {
          alert(message);
          setIsDelete(_id);
        }
      })
      .catch((err) => {
        let { success, message } = err.response.data;

        alert(message);
      });
  };

  let five_days_ago = new Date();
  five_days_ago.setDate(five_days_ago.getDate() - 5);

  console.log("five_days_ago", five_days_ago);

  let recent_employee = empFormData.filter((item) => {
    let joiningDate = new Date(item.empDateOfJoinig);
    return joiningDate >= five_days_ago;
  });

  console.log("recent_employee", recent_employee);

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
          <CardAction>
            <Dialog
              open={openModal}
              onOpenChange={() => {
                setOpenModal(true);
              }}
            >
              <div className="text-end">
                <DialogTrigger className="h-10 w-50 border-2 border-white rounded-2xl bg-blue-600 text-white">
                  Add Employee
                </DialogTrigger>
              </div>
            </Dialog>
            {/* Add Employee Record Modal */}
            <Dialog open={openModal}>
              <DialogContent className="h-150 scroll-smooth overflow-scroll">
                <DialogHeader>
                  <DialogTitle>Employee Form</DialogTitle>
                  <DialogDescription>
                    <div>
                      <label className="font-bold text-black">Emp Id</label>
                    </div>
                    <div className="mb-5">
                      <input
                        className="w-full h-8 border-2 border-black rounded"
                        type="text"
                        placeholder="Enter the employee id"
                        name="empId"
                        onChange={handleChange}
                      ></input>
                      <p>{error.empId}</p>
                    </div>
                    <div className="">
                      <label className="font-bold text-black">Emp Name</label>
                    </div>
                    <div className="mb-5">
                      <input
                        className="w-full h-8 border-2 border-black rounded"
                        type="text"
                        placeholder="Enter the employee Name"
                        name="empName"
                        onChange={handleChange}
                      ></input>
                    </div>
                    <div className="">
                      <label className="font-bold text-black">Emp Email</label>
                    </div>
                    <div className="mb-5">
                      <input
                        className="w-full h-8 border-2 border-black rounded"
                        type="text"
                        placeholder="Enter the employee Email"
                        name="empEmail"
                        onChange={handleChange}
                      ></input>
                    </div>
                    <div className="">
                      <label className="font-bold text-black">Emp Phone</label>
                    </div>
                    <div className="mb-5">
                      <input
                        className="w-full h-8 border-2 border-black rounded"
                        type="text"
                        placeholder="Enter the employee phone number"
                        name="empPhone"
                        onChange={handleChange}
                      ></input>
                    </div>
                    <div className="">
                      <label className="font-bold text-black">
                        Emp Address
                      </label>
                    </div>
                    <div className="mb-5">
                      <input
                        className="w-full h-8 border-2 border-black rounded"
                        type="text"
                        placeholder="Enter the employee address"
                        name="empAddress"
                        onChange={handleChange}
                      ></input>
                    </div>
                    <div className="">
                      <label className="font-bold text-black">
                        Emp date of birth
                      </label>
                    </div>
                    <div className="mb-5">
                      <input
                        className="w-full h-8 border-2 border-black rounded"
                        type="date"
                        placeholder="Enter the employee dob"
                        name="empDateOfBirth"
                        onChange={handleChange}
                      ></input>
                    </div>
                    <div className="">
                      <label className="font-bold text-black">
                        Emp Joining Date
                      </label>
                    </div>
                    <div className="mb-5">
                      <input
                        className="w-full h-8 border-2 border-black rounded"
                        type="date"
                        placeholder="Enter the employee joining date"
                        name="empDateOfJoinig"
                        onChange={handleChange}
                      ></input>
                    </div>
                    <div className="">
                      <label className="font-bold text-black">
                        Emp Department
                      </label>
                    </div>
                    <div className="mb-5">
                      <input
                        className="w-full h-8 border-2 border-black rounded"
                        type="text"
                        placeholder="Enter the employee department"
                        name="empDepartment"
                        onChange={handleChange}
                      ></input>
                    </div>
                    <div className="">
                      <label className="font-bold text-black">
                        Emp Designation
                      </label>
                    </div>
                    <div className="mb-5">
                      <input
                        className="w-full h-8 border-2 border-black rounded"
                        type="text"
                        placeholder="Enter the employee designation"
                        name="empDesignation"
                        onChange={handleChange}
                      ></input>
                    </div>
                    <div>
                      <button
                        className="h-10 w-25 border-2 bg-red-500 rounded-3xl text-white"
                        onClick={() => {
                          setOpenModal(false);
                        }}
                      >
                        close
                      </button>
                      <button
                        className="h-10 w-25 border-2 bg-blue-600 rounded-3xl text-white"
                        onClick={handleClick}
                      >
                        submit
                      </button>
                    </div>
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </CardAction>
        </CardHeader>
        <CardContent>
          {/* Table JSX */}

          <table className="w-full border-collapse border border-gray-400">
            <thead>
              <tr>
                <th className="border border-gray-300">Emp Id</th>
                <th className="border border-gray-300">Emp Name</th>
                <th className="border border-gray-300">Emp Email</th>
                <th className="border border-gray-300">Emp Phone</th>
                <th className="border border-gray-300">Emp Address</th>
                <th className="border border-gray-300">Emp DOB</th>
                <th className="border border-gray-300">Date of joining</th>
                <th className="border border-gray-300">Department</th>
                <th className="border border-gray-300">Designation</th>
                <th className="border border-gray-300">Action</th>
              </tr>
            </thead>
            <tbody>
              {empFormData.map((item) => {
                return (
                  <>
                    <tr>
                      <td className="border border-gray-300">{item.empId}</td>
                      <td className="border border-gray-300">{item.empName}</td>
                      <td className="border border-gray-300">
                        {item.empEmail}
                      </td>
                      <td className="border border-gray-300">
                        {item.empPhone}
                      </td>
                      <td className="border border-gray-300">
                        {item.empAddress}
                      </td>
                      <td className="border border-gray-300">
                        {item.empDateOfBirth}
                      </td>
                      <td className="border border-gray-300">
                        {item.empDateOfJoinig}
                      </td>
                      <td className="border border-gray-300">
                        {item.empDepartment}
                      </td>
                      <td className="border border-gray-300">
                        {item.empDesignation}
                      </td>
                      <td class="border border-gray-300 ...">
                        <Dialog
                          open={openEditModal}
                          onOpenChange={() => {
                            setOpenEditModal(true);
                            setFilterData(
                              empFormData.filter(
                                (data) => data._id === item._id,
                              ),
                            );
                          }}
                        >
                          <DialogTrigger className="h-8 w-20 border-2 border-white rounded-2xl bg-blue-600 text-white">
                            Edit
                          </DialogTrigger>
                        </Dialog>
                        <button
                          className="ml-2 h-8 w-28 border-2 border-white rounded-2xl bg-green-600 text-white"
                          onClick={() => handleOpenAccountModal(item)}
                        >
                          Create Account
                        </button>
                        <button
                          className="ml-2 h-8 w-20 border-2 border-white rounded-2xl bg-red-600 text-white"
                          onClick={() => handleDelete(item._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  </>
                );
              })}
            </tbody>
          </table>
        </CardContent>
      </Card>

      {/* Create Employee Account Modal */}
      <Dialog open={openAccountModal} onOpenChange={setOpenAccountModal}>
        <DialogContent className="h-150 scroll-smooth overflow-scroll">
          <DialogHeader>
            <DialogTitle>Create Employee Account</DialogTitle>
            <DialogDescription>
              <div>
                <label className="font-bold text-black">Employee Name</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded bg-gray-100"
                  type="text"
                  name="name"
                  value={selectedEmployee?.empName || ""}
                  onChange={handleAccountChange}
                />
              </div>
              <div className="">
                <label className="font-bold text-black">Employee Email</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded bg-gray-100"
                  type="text"
                  name="email"
                  value={selectedEmployee?.empEmail || ""}
                  onChange={handleAccountChange}
                />
              </div>
              <div className="">
                <label className="font-bold text-black">Password</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="password"
                  placeholder="Enter a password"
                  name="password"
                  onChange={handleAccountChange}
                />
                <p className="text-red-600">{accountError.password}</p>
              </div>
              <div className="">
                <label className="font-bold text-black">Confirm Password</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="password"
                  placeholder="Confirm the password"
                  name="confirmPassword"
                  onChange={handleAccountChange}
                />
                <p className="text-red-600">{accountError.confirmPassword}</p>
              </div>
              <div className="">
                <label className="font-bold text-black">Role</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="text"
                  placeholder="Enter role (e.g. employee)"
                  name="role"
                  value={accountData.role || "employee"}
                  onChange={handleAccountChange}
                />
              </div>
              <div>
                <button
                  className="h-10 w-25 border-2 bg-red-500 rounded-3xl text-white"
                  onClick={() => {
                    setOpenAccountModal(false);
                  }}
                >
                  Close
                </button>
                <button
                  className="ml-3 h-10 w-28 border-2 bg-blue-600 rounded-3xl text-white"
                  onClick={handleAccountCreate}
                >
                  Create
                </button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>

      {/* Edit Employee Record Modal */}
      <Dialog open={openEditModal}>
        <DialogContent className="h-150 scroll-smooth overflow-scroll">
          <DialogHeader>
            <DialogTitle>Edit Employee Form</DialogTitle>
            <DialogDescription>
              <div>
                <label className="font-bold text-black">Emp Id</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="text"
                  placeholder="Enter the employee id"
                  name="empId"
                  defaultValue={filterData[0].empId}
                  onChange={handleEditChange}
                ></input>
              </div>
              <div className="">
                <label className="font-bold text-black">Emp Name</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="text"
                  placeholder="Enter the employee Name"
                  name="empName"
                  defaultValue={filterData[0].empName}
                  onChange={handleEditChange}
                ></input>
              </div>
              <div className="">
                <label className="font-bold text-black">Emp Email</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="text"
                  placeholder="Enter the employee Email"
                  name="empEmail"
                  defaultValue={filterData[0].empEmail}
                  onChange={handleEditChange}
                ></input>
              </div>
              <div className="">
                <label className="font-bold text-black">Emp Phone</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="text"
                  placeholder="Enter the employee phone number"
                  name="empPhone"
                  defaultValue={filterData[0].empPhone}
                  onChange={handleEditChange}
                ></input>
              </div>
              <div className="">
                <label className="font-bold text-black">Emp Address</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="text"
                  placeholder="Enter the employee address"
                  name="empAddress"
                  defaultValue={filterData[0].empAddress}
                  onChange={handleEditChange}
                ></input>
              </div>
              <div className="">
                <label className="font-bold text-black">
                  Emp date of birth
                </label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="date"
                  placeholder="Enter the employee dob"
                  name="empDateOfBirth"
                  defaultValue={filterData[0].empDateOfBirth}
                  onChange={handleEditChange}
                ></input>
              </div>
              <div className="">
                <label className="font-bold text-black">Emp Joining Date</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="date"
                  placeholder="Enter the employee joining date"
                  name="empDateOfJoinig"
                  defaultValue={filterData[0].empDateOfJoinig}
                  onChange={handleEditChange}
                ></input>
              </div>
              <div className="">
                <label className="font-bold text-black">Emp Department</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="text"
                  placeholder="Enter the employee department"
                  name="empDepartment"
                  defaultValue={filterData[0].empDepartment}
                  onChange={handleEditChange}
                ></input>
              </div>
              <div className="">
                <label className="font-bold text-black">Emp Designation</label>
              </div>
              <div className="mb-5">
                <input
                  className="w-full h-8 border-2 border-black rounded"
                  type="text"
                  placeholder="Enter the employee designation"
                  name="empDesignation"
                  defaultValue={filterData[0].empDesignation}
                  onChange={handleEditChange}
                ></input>
              </div>
              <div>
                <button
                  className="h-10 w-25 border-2 bg-red-500 rounded-3xl text-white"
                  onClick={() => {
                    setOpenEditModal(false);
                  }}
                >
                  close
                </button>
                <button
                  className="h-10 w-25 border-2 bg-blue-600 rounded-3xl text-white"
                  onClick={handleEditClick}
                >
                  submit
                </button>
              </div>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}
