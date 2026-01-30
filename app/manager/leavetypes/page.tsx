import {
  getAllLeaveTypes,
  createLeaveType,
  deleteLeaveType,
} from "@/app/actions/manager";

export default async function LeaveTypes() {
  const leaveTypes = await getAllLeaveTypes();

  async function handleCreate(formData: FormData) {
    "use server";
    await createLeaveType(
      formData.get("name") as string,
      parseInt(formData.get("days") as string),
    );
  }

  async function handleDelete(formData: FormData) {
    "use server";
    await deleteLeaveType(formData.get("id") as string);
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Leave Types</h1>

      <form action={handleCreate} className="border rounded p-4 flex gap-2">
        <input
          name="name"
          placeholder="Leave type"
          required
          className="flex-1 p-2 border rounded"
        />
        <input
          name="days"
          type="number"
          placeholder="Days"
          required
          className="w-24 p-2 border rounded"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add
        </button>
      </form>

      <div className="space-y-2">
        {leaveTypes.map((t) => (
          <div
            key={t.id}
            className="border rounded p-3 flex justify-between items-center"
          >
            <div>
              <span className="font-semibold">{t.name}</span>
              <span className="text-gray-600 ml-2">({t.defaultDays} days)</span>
            </div>
            <form action={handleDelete}>
              <input type="hidden" name="id" value={t.id} />
              <button className="text-red-600">Delete</button>
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
