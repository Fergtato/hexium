import { createRoot } from "react-dom/client";
import { DialogProvider, installKeyboardInset, installPhoneMode } from "hexium";
import "hexium/styles.css";
import "hexium/shell.css";
import "hexium/media.css";
import "hexium/phone.css";
import "./demo.css";
import { Demo } from "./Demo";

installPhoneMode();
installKeyboardInset();
createRoot(document.getElementById("root")!).render(<DialogProvider><Demo /></DialogProvider>);
