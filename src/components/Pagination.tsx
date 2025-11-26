export default function Pagination({
  page,
  totalPages,
  setPage,
}: {
  page: number;
  totalPages: number;
  setPage: (p: number) => void;
}) {
  const prev = () => {
    if (page > 1) setPage(page - 1);
  };

  const next = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <div style={{ marginTop: 20 }}>
      <button onClick={prev} disabled={page === 1}>
        Previous
      </button>

      <span style={{ margin: "0 10px" }}>
        Trang {page}/{totalPages}
      </span>

      <button onClick={next} disabled={page === totalPages}>
        Next
      </button>
    </div>
  );
}
