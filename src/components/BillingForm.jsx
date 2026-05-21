const BillingForm = () => {
  return (
    <div className="bg-white rounded-2xl p-8 flex-1 border border-gray-200">

      <p className="text-sm text-gray-400 mb-5 cursor-pointer">
        ← Back to plans
      </p>

      <h1 className="text-3xl font-bold text-[#1E293B]">
        Review your details
      </h1>

      <h3 className="mt-6 text-lg font-semibold text-[#1E293B]">
        Billing Information
      </h3>

      <div className="grid md:grid-cols-2 gap-5 mt-6">

        <Input label="Company Name" />
        <Input label="Email" />

        <Input label="GST Number (Optional)" />
        <Input label="PAN Number (Optional)" />

        <Input label="Premise/House no." />
        <Input label="Street" />

        <Select label="State" />
        <Select label="City" />

        <Input label="Country" />
        <Input label="Pin Code" />

      </div>

      <div className="flex justify-end gap-4 mt-10">

        <button className="px-6 py-3 rounded-xl border font-medium">
          Cancel
        </button>

        <button className="px-6 py-3 rounded-xl bg-[#2F80ED] text-white font-medium">
          Save Details
        </button>

      </div>

    </div>
  );
};

const Input = ({ label }) => {
  return (
    <div>
      <label className="text-sm text-gray-500 block mb-2">
        {label}
      </label>

      <input
        type="text"
        placeholder={label}
        className="w-full border border-gray-200 rounded-xl px-4 h-12 outline-none focus:border-blue-500"
      />
    </div>
  );
};

const Select = ({ label }) => {
  return (
    <div>
      <label className="text-sm text-gray-500 block mb-2">
        {label}
      </label>

      <select className="w-full border border-gray-200 rounded-xl px-4 h-12 outline-none">

        <option>Select {label}</option>

      </select>
    </div>
  );
};

export default BillingForm;