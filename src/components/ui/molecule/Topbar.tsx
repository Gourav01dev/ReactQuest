"use client";
import React from "react";
import Input from "../atom/Input";
import Button from "../atom/Button";
import { FaSearch, FaUserCircle, FaBell, FaCog } from "react-icons/fa";
import { MdOutlineAddHome } from "react-icons/md";
import { CiSettings } from "react-icons/ci";
import { FiMessageCircle } from "react-icons/fi";
import { IoMdNotificationsOutline } from "react-icons/io";
import Image from "next/image";

const Topbar = () => {
    return (
        <div className="flex items-center justify-between w-full p-4 border-b bg-white">
            <div className="flex items-center gap-2 w-1/3">
                <Input
                    placeholder="Search Events..."
                    icons={<FaSearch />}
                    className="bg-[#F9F9F9] text-[#878787] border border-gray-300"
                    handleChange={() => { }}
                    value=""
                />

            </div>

            <div className="flex items-center gap-3 ">
                <Button
                    label="New Client"
                    variant="secondary"
                    onClick={() => { }}
                    icon={<MdOutlineAddHome />}
                    className="!text-black py-2 px-2 h-fit text-sm"
                />

                <Button
                    label="New Work Order"
                    variant="primary"
                    onClick={() => { }}
                    className="!bg-black py-2 px-2 text-white h-fit whitespace-nowrap text-sm"
                    icon={<MdOutlineAddHome />}


                />
 <div className="flex items-center gap-3">
  <button className="w-10 h-10 flex items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm hover:bg-gray-100">
    <CiSettings className="text-gray-600 cursor-pointer" size={20} />
  </button>

  <button className="w-10 h-10 flex items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm hover:bg-gray-100">
    <FiMessageCircle className="text-gray-600 cursor-pointer" size={20} />
  </button>

  <button className="w-10 h-10 flex items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm hover:bg-gray-100 relative">
    <IoMdNotificationsOutline className="text-gray-600 cursor-pointer" size={22} />
    {/* Red dot notification */}
    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
  </button>

  <Image
    src="/userProfile.png"
    alt="User Profile"
    height={40}
    width={40}
    className="shrink-0 rounded-2xl border border-gray-200 shadow-sm object-cover"
  />
</div>

            </div>
        </div>
    );
};

export default Topbar;
