type Props = {
  onClick: VoidFunction;
  label?: string;
};

export default function CustoButton({ onClick, label = "Sort" }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bg-slate-700 hover:bg-slate-600 mx-2 text-white font-medium py-2 px-4 rounded-lg transition-colors"
    >
      {label}
    </button>
  );
}
