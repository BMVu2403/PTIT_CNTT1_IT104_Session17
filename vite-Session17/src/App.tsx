import SetName from "./components/PTIT_CNTT1_IT104_Session17_Bai01/SetName";
import ProductInfo from "./components/PTIT_CNTT1_IT104_Session17_Bai02/ProductInfo";
import ChangeColor from "./components/PTIT_CNTT1_IT104_Session17_Bai03/ChangeColor";
import Toggle from "./components/PTIT_CNTT1_IT104_Session17_Bai04/Toggle";
import Form from "./components/PTIT_CNTT1_IT104_Session17_Bai05/Form";
import CountText from "./components/PTIT_CNTT1_IT104_Session17_Bai06/CountText";
import Select from "./components/PTIT_CNTT1_IT104_Session17_Bai07/Select";
import Checkbox from "./components/PTIT_CNTT1_IT104_Session17_Bai08/Checkbox";

function App() {
  return (
    <div>
      <SetName />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <ProductInfo />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <ChangeColor />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Toggle />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Form />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <CountText />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Select />
      <hr style={{ width: "100%", border: "1px solid gray" }} />
      <Checkbox />
    </div>
  );
}

export default App;
