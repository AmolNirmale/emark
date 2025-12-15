const backendHost = '127.0.0.1';
const backendPort = 8181;

/**
 * @type {import('vite').CommonServerOptions['proxy']}
 */
export default {
  '^/(api|management|v3/api-docs|services)': {
    target: `http://${backendHost}:${backendPort}`,
    xfwd: true,
  },
};
