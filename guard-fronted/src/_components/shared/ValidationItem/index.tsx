import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CancelRoundedIcon from "@mui/icons-material/CancelRounded";


export const ValidationItem = ({ valid, children }: { valid: boolean; children: React.ReactNode }) => {
  return (
    <div className="flex items-center gap-2">
      {valid ? (
        <CheckCircleRoundedIcon className="text-green-400" fontSize="small" />
      ) : (
        <CancelRoundedIcon className="text-[#E61E32]" fontSize="small" />
      )}
      <span className="text-white text-base">
        {children}
      </span>
    </div>
  );
};
