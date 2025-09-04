import { RootService } from "typexpress"
import { WinstonService, WinstonConf } from "./WinstonService.js"
import { Actions, LogLevel } from "./types.js"



let root: RootService

beforeEach(async () => {

	root = await RootService.Start([
		<WinstonConf>{
			class: "log",
			children: [
				<WinstonConf>{
					class: "log/console",
				}
			]
		},
		<WinstonConf>{
			name: "logbase",
			class: "log",
		},
	])
})

afterAll(async () => {
	if (!root) return
	await RootService.Stop(root)
})

/**

 */
test("creazione", async () => {
	/**
	 * E' possibile quindi chiamare questo servizio e generare dei log
	 * in base ai `LogTransportService` definiti come children  
	 */
	// Quindi posso prelevare il SERVICE con il `PathFinder`
	// in questo caso la `path` è "/log"
	const log = root?.nodeByPath("/log")
	expect(log instanceof WinstonService).toBeTruthy()

})

test("log", async () => {
	// ottenuto il servizio...
	const log = root.nodeByPath<WinstonService>("/log")!
	// ...quindi posso generare un log
	log.execute({ type: Actions.LOG, payload: { message: "test log!" } })
})

test("log base", async () => {
	// ottenuto il servizio...
	const log = root.nodeByPath<WinstonService>("/logbase")!
	// ...quindi posso generare un log
	log.execute({ type: Actions.LOG, payload: { level: LogLevel.WARN,  message: "test log!" } })
})

// test("log base without level", async () => {
// 	// sent directly a message
// 	WinstonService.Send(root, "another log")
// })
