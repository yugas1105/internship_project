import CustomTable from "../../../../components/CustomTable.jsx";
import { fetchMouByCompany } from "../../../../apiCalls/MousApi.jsx";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";

const ActiveColleges = () => {
  const { userData } = useSelector((state) => state.user);

  const companyId = userData?.profileKey?._id;

  const { data: mous = [], isLoading } = useQuery({
    queryKey: ["mous", companyId],
    queryFn: () => fetchMouByCompany(companyId),
    enabled: !!companyId,
  });

  // ✅ ONLY ACCEPTED
  const acceptedMous = mous.filter(
    (mou) => mou.status === "Accepted"
  );

  const columns = [
    {
      accessorKey: "collegeId.name",
      header: "College",
    },
    {
      accessorKey: "collegeId.contactEmail",
      header: "College Email",
    },
    {
      accessorKey: "collegeId.contactPhone",
      header: "College Phone",
    },
    {
      accessorKey: "signedAt",
      header: "Signed Date",
      Cell: ({ cell }) =>
        cell.getValue()
          ? new Date(cell.getValue()).toLocaleDateString()
          : "-",
    },
  ];

  return (
    <CustomTable
      columns={columns}
      data={acceptedMous}
      rowHeight={40}
      loading={isLoading}
    />
  );
};

export default ActiveColleges;
