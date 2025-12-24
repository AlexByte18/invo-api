import { Server } from '../src/presentation/server';
import { envs } from "../src/config/envs";

jest.mock('../src/presentation/server');

describe('Testing App.ts', () => {
  test('should work', async () => {
    await import('../src/app');

    console.log("🚀 ~ envs:", envs)
    expect(Server).toHaveBeenCalledTimes(1);
    expect(Server).toHaveBeenCalledWith({
      port: envs.PORT,
      routes: expect.any(Function),
    });

    expect(Server.prototype.start).toHaveBeenCalledWith();
  })
})