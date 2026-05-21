import BillingForm from "./components/BillingForm";
import OrderSummary from "./components/OrderSummary";
import Header from "./components/Header";

function App() {
  return (
    <div className="min-h-screen bg-[#F5F6FA]">

      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">

        <div className="flex flex-col lg:flex-row gap-6">

          <BillingForm />

          <OrderSummary />

        </div>

      </div>

    </div>
  );
}

export default App;