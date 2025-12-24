import { Server } from "./presentation/server";
import { envs } from "./config/envs";
import { AppRoutes } from "./presentation/routes";

(async() => {
  console.log("🚀 ~ before main")
  
  main();
})()

function main() {
  console.log("🚀 ~ main")
  const server = new Server({ port: envs.PORT, routes: AppRoutes.routes });
  
  server.start();
}