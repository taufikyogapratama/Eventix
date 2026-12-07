type props = {
  status: "Active" | "Done" | "Expired";
};

const Status = (props: props) => {
  let className: string;
  if (props.status === "Active") {
    className = "bg-success/40 text-success-fg";
  } else if (props.status === "Expired") {
    className = "bg-danger/40 text-danger-fg";
  } else {
    className = "bg-blue-500/40 text-blue-300";
  }
  return (
    <div className={`${className} inline py-1 px-3 rounded-2xl`}>
      {props.status}
    </div>
  );
};

export default Status;
