import { WinstonService, WinstonConf } from "./WinstonService.js"
import FileService from "./transport/FileService.js"
import ConsoleService from "./transport/ConsoleService.js"



export {
	WinstonService as default,
	WinstonService as Service,
	WinstonConf as conf,
	FileService as file,
	ConsoleService as console
}

export * from "./utils.js"