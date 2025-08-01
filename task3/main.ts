import { add, subtract } from "./math.js"
import { capitalize, logMessage  } from "./utils.js"

logMessage(add(2, 5).toString());
logMessage(subtract(5, 2).toString());
logMessage(capitalize("mornies"));

