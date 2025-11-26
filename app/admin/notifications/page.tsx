"use client";

import { useGetData } from "@/app/utils/fetch/axiosConfig/FetchData";
import Pagination from "@/components/shared/pagination/Pagination";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { UserUpdateModal } from "@/components/UserUpdateModal";
import { Search } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function PhoneNotifications() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const LIMIT = 20;

  // ✅ Properly parse page number
  const pageParam = Number(searchParams.get("page")) || 1;
  const searchQuery = searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] = useState(searchQuery);
  const queryString = `?status=blocked&page=${pageParam}&limit=${LIMIT}&searchTerm=${encodeURIComponent(searchQuery)}`;

  const { data, isLoading } = useGetData<any>(
    ["notification", pageParam, searchQuery],
    `/notification/get-admins-notifications${queryString}`
  );

  // ✅ handle search submit
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newQuery = new URLSearchParams({
      page: "1",
      search: searchTerm,
      status: "blocked",
      limit: String(LIMIT),
    }).toString();

    router.push(`/notification/get-admins-notifications?${newQuery}`);
  };

  useEffect(() => {
    setSearchTerm(searchQuery);
  }, [searchQuery]);

  const totalPages = Math.ceil(data?.data?.meta?.total / LIMIT) || 1;
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (user: any) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };
  return (
    <div className="p-6">
      {/* Search Bar */}
      <form
        onSubmit={handleSearch}
        className="mb-6 flex items-center space-x-2"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search users..."
            className="bg-white border border-gray-200 pl-10 h-10 w-full"
          />
        </div>
        <Button type="submit" className="h-10 px-4">
          Search
        </Button>
      </form>

      {/* Users List */}
      <div className="space-y-3">
        {data?.data?.data?.result?.map((item: any, index: number) => (
          <Card key={index} className={`bg-white ${!item.read ? "border-blue-400" : ""}`}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={item?.sender?.image || "/placeholder.svg"} />
                    <AvatarFallback>
                      {item?.sender?.firstName?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {item?.sender?.firstName} {item?.sender?.lastName}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {item?.message}
                    </p>

                    {/* Created Time */}
                    <span className="text-xs text-gray-400">
                      {new Date(item?.createdAt).toLocaleString()}
                    </span>
                  </div>
                </div>

                {/* Read Status Icon */}
                {!item.read ? (
                  <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                    New
                  </span>
                ) : (
                  <span className="text-xs text-gray-400">Viewed</span>
                )}
              </div>

              {/* <div className="mt-2 p-2">
                <Button
                  variant="default"
                  size="sm"
                  className="p-1 text-sm"
                  onClick={() => handleOpenModal(item)}
                >
                  View Detail
                </Button>
              </div> */}

            </CardContent>
          </Card>
        ))}

        {/* Pagination */}
        <Pagination
          total={totalPages}
          perPage={LIMIT}
          currentPage={pageParam}
          route={searchQuery}
        />
      </div>

      {/* ✅ Modal Component */}
      {selectedUser && (
        <UserUpdateModal
          open={isModalOpen}
          onClose={handleCloseModal}
          user={selectedUser}
        />
      )}
    </div>
  );
}
