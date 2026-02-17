import { http } from "./http";

export const api = {
  // auth
  login: (email, password) => http.post("/auth/login", { email, password }),
  register: (email, password, role) => http.post("/auth/register", { email, password, role }),

  // batches
  getBatches: () => http.get("/batchs"),
  createBatch: (payload) => http.post("/batchs", payload),
  enroll: (batchId, studentId) => http.post('/batches/${batchId}/enroll/${studentId}'),

  // fees (ADMIN)
  getFees: () => http.get("/fees"),
  createFee: (payload) => http.post("/fees", payload),

  // payments
  parentMyFees: () => http.get("/payments/my-fees"),
  parentPayFee: (feeId) => http.post(`/payments/pay/${feeId}`),
  adminPaymentsAudit: (q) => http.get(`/payments/audit${q ? `?q=${encodeURIComponent(q)}` : ""}`),

  // notifications
  myNotifications: () => http.get("/notifications/me"),
  markNotificationRead: (id) => http.put(`/notifications/${id}/read`),

  // students
  getStudents: () => http.get("/students"),
  createStudent: (payload) => http.post("/students", payload),

  // homework
  getHomeworkByBatch: (batchId) => http.get(`/homeworks/batchs/${batchId}`),
  createHomework: (payload) => http.post("/homeworks", payload),

  // attendance
  markAttendance: (payload) => http.post("/attendances/marks", payload),
  getAttendanceForBatchDate: (batchId, date) => http.get(`/attendances/batchs/${batchId}?date=${date}`),
};