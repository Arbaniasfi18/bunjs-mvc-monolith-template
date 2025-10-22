import index from "../index.html";
import * as AuthController from '../Controller/AuthController';

export const routes = {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/hello": {
      GET: AuthController.LoginIndex,
    },

    "/api/hello/:name": AuthController.getHelloWithName,
};