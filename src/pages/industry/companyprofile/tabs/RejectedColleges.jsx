import CustomTable from "../../../../components/CustomTable.jsx";
import { fetchMouByCompany } from "../../../../apiCalls/MousApi.jsx";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";

const RejectedColleges = () => {
  const { userData } = useSelector((state) => state.user);

  const companyId = userData?.profileKey?._id;

  const { data: mous = [], isLoading } = useQuery({
    queryKey: ["mous", companyId],
    queryFn: () => fetchMouByCompany(companyId),
    enabled: !!companyId,
  });

  // ❌ ONLY REJECTED
  const rejectedMous = mous.filter(
    (mou) => mou.status === "Rejected"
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
      accessorKey: "approachDate",
      header: "Rejected On",
      Cell: ({ cell }) =>
        new Date(cell.getValue()).toLocaleDateString(),
    },
  ];

  return (
    <CustomTable
      columns={columns}
      data={rejectedMous}
      rowHeight={40}
      loading={isLoading}
    />
  );
};

export default RejectedColleges;
