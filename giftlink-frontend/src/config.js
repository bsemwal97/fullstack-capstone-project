const config = { backendUrl: (process.env.REACT_APP_BACKEND_URL || '').replace(/\/$/, '') };
export { config as urlConfig };
