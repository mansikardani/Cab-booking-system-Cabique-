export const getUser = () => localStorage.getItem('session_uid');
export const getVendor = () => localStorage.getItem('session_vid');
export const getAdmin = () => sessionStorage.getItem('session_id');

export const clearUser = () => localStorage.removeItem('session_uid');
export const clearVendor = () => localStorage.removeItem('session_vid');
export const clearAdmin = () => sessionStorage.removeItem('session_id');

export const isLoggedIn = () => !!getUser();
export const isVendorLoggedIn = () => !!getVendor();
export const isAdminLoggedIn = () => !!getAdmin();
