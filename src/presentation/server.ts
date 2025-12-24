import express, { Router } from "express";

interface Options {
  port: number;
  public_path?: string;
  routes: Router;
}

export class Server {
  public readonly app = express();
  private readonly port: number;
  private readonly routes: Router;
  private serverListener?: any;

  constructor(options: Options) {
    this.port = options.port;
    this.routes = options.routes;
  } 

  async start() {
    console.log('🚀 Server started')

    this.app.use(this.routes);
    
    this.serverListener = this.app.listen(this.port, () => {
      console.log(`🟢 Server is running on port ${ this.port }`)
    });
  }

  public close() {
    this.serverListener?.close();
  }
}