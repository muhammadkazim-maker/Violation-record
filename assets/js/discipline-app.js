/**
 * Hadi Education System - School Discipline Tracker
 * High Performance Real-Time Engine & Responsive UI Controller
 * Primary Device: Android Phones (360px–430px) & Desktop (1200–1280px)
 * Multi-User Attribution, Issues & Collaborative Efforts Hub,
 * Multi-Client Real-Time Sync (BroadcastChannel + IndexedDB + Firestore Ready),
 * Mobile Bottom Navigation, 5-Tier Severity Meters, and PWA Caching.
 */

(function () {
  'use strict';

  // --- Constants & Storage Keys (v4 Engine) ---
  const STORAGE_KEY = 'hes_discipline_tracker_v9_schooliee';
  const DB_NAME = 'HES_Discipline_DB_v9_schooliee';
  const DB_VERSION = 1;
  const SYNC_CHANNEL_NAME = 'hes_discipline_live_sync_v9';

  // Multi-tab & multi-window instant synchronization
  const syncChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(SYNC_CHANNEL_NAME) : null;

  // 5 Violation Severity Tiers (Low, Medium, High, Extreme, Ultra)
  const SEVERITY_CONFIG = {
    Low: { points: 5, color: '#10B981', badgeClass: 'sev-low-badge', label: 'Low' },
    Medium: { points: 12, color: '#F59E0B', badgeClass: 'sev-medium-badge', label: 'Medium' },
    High: { points: 25, color: '#F97316', badgeClass: 'sev-high-badge', label: 'High' },
    Extreme: { points: 45, color: '#EF4444', badgeClass: 'sev-extreme-badge', label: 'Extreme' },
    Ultra: { points: 75, color: '#581C87', badgeClass: 'sev-ultra-badge', label: 'Ultra' }
  };

  // Seed Data: 134 Students from Schooliee PDF, 0 Violations (clean slate)
  const INITIAL_SEED = {
    students: [
      {"id": "std-1", "name": "Abid Abdullah", "fatherName": "Muhammad Riaz", "classSection": "6th", "rollNo": "296", "guardianPhone": "03083286092", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-2", "name": "Adnan Haider", "fatherName": "Irfan Abbas", "classSection": "6th", "rollNo": "258", "guardianPhone": "03027979327", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-3", "name": "Ali Hasnain Hamdani", "fatherName": "Syed Faiz Ali Shah", "classSection": "6th", "rollNo": "261", "guardianPhone": "03005394327", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-4", "name": "Aon Abbas", "fatherName": "Mazhar Iqabal", "classSection": "6th", "rollNo": "256", "guardianPhone": "03004096315", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-5", "name": "Muhammad Hashim Raza", "fatherName": "Mehtab Hassan", "classSection": "6th", "rollNo": "259", "guardianPhone": "03085701214", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-6", "name": "Muhammad Ibrahim", "fatherName": "Abid Hussain", "classSection": "6th", "rollNo": "257", "guardianPhone": "03227838001", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-7", "name": "Muhammad Shayan Mehdi", "fatherName": "Ghulam Sajjad", "classSection": "6th", "rollNo": "255", "guardianPhone": "+966537205065", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-8", "name": "Muhammad Wafa Abbas", "fatherName": "Ghualm Subhani", "classSection": "6th", "rollNo": "266", "guardianPhone": "03125960216", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-9", "name": "Natiq Raza", "fatherName": "Nasir Raza", "classSection": "6th", "rollNo": "311", "guardianPhone": "03007209514", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-10", "name": "Syed Ali Mursaleen", "fatherName": "Syed Jaffer Hussain", "classSection": "6th", "rollNo": "261", "guardianPhone": "03075672914", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-11", "name": "Asad Abbas", "fatherName": "Nawab Khan", "classSection": "7th", "rollNo": "246", "guardianPhone": "03135654176", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-12", "name": "Ayan Haider", "fatherName": "Malik Shakir Abbas", "classSection": "7th", "rollNo": "229", "guardianPhone": "03034069412", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-13", "name": "Essa Raza", "fatherName": "Qaiser Abbas", "classSection": "7th", "rollNo": "226", "guardianPhone": "03431219214", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-14", "name": "Haider Ali", "fatherName": "Muhammad ramzan", "classSection": "7th", "rollNo": "231", "guardianPhone": "03327046946", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-15", "name": "Kamran Ashfaq", "fatherName": "Muhammad Ashfaq", "classSection": "7th", "rollNo": "232", "guardianPhone": "03152642070", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-16", "name": "Katif Sibtain", "fatherName": "Muhammad Sibtain", "classSection": "7th", "rollNo": "227", "guardianPhone": "03229030326", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-17", "name": "Muhammad Aabis Mehdi", "fatherName": "Chaudary Mustansar Aziz", "classSection": "7th", "rollNo": "225", "guardianPhone": "03145924832", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-18", "name": "Muhammad Naqi Raza", "fatherName": "Raza Abbas", "classSection": "7th", "rollNo": "316", "guardianPhone": "03345346953", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-19", "name": "Muhammad Qais Mahdi", "fatherName": "Tasawwar Abbas", "classSection": "7th", "rollNo": "234", "guardianPhone": "03065228739", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-20", "name": "Muhammad Sarim Abbas", "fatherName": "Waqar Hussain", "classSection": "7th", "rollNo": "236", "guardianPhone": "03348717312", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-21", "name": "Muhammad Uzair Hassan", "fatherName": "Shakeel Ahmad", "classSection": "7th", "rollNo": "241", "guardianPhone": "03440158872", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-22", "name": "Rehan Abbas", "fatherName": "Khuda Bakhsh", "classSection": "7th", "rollNo": "235", "guardianPhone": "03004801939", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-23", "name": "Shahbaz Ali", "fatherName": "Zafar Iqbal", "classSection": "7th", "rollNo": "237", "guardianPhone": "03125960216", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-24", "name": "Syed Muhammad Sahil Abbas", "fatherName": "Syed Haider Abbas", "classSection": "7th", "rollNo": "315", "guardianPhone": "03345001541", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-25", "name": "Syed Muhammad Taqi Hamdani", "fatherName": "Syed Zaheer Hussain Shah", "classSection": "7th", "rollNo": "243", "guardianPhone": "03414397765", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-26", "name": "Syed Muhammad Taqi Kazmi", "fatherName": "Syed Nasir Shah", "classSection": "7th", "rollNo": "228", "guardianPhone": "03156697214", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-27", "name": "Syed Qaim Ali Mehdi", "fatherName": "Syed Nazim Abbas Shah", "classSection": "7th", "rollNo": "242", "guardianPhone": "03335138269", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-28", "name": "Taqi Haider", "fatherName": "Hasnain Haider", "classSection": "7th", "rollNo": "250", "guardianPhone": "03445266714", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-29", "name": "Taseer Asghar", "fatherName": "Javaid Hussain Shah", "classSection": "7th", "rollNo": "233", "guardianPhone": "03319581214", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-30", "name": "Ali Basil", "fatherName": "Bilal Hussain", "classSection": "8th", "rollNo": "204", "guardianPhone": "03085701214", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-31", "name": "Ali Hassan", "fatherName": "Syed Zamir ul Hassan Haidari", "classSection": "8th", "rollNo": "211", "guardianPhone": "03025302927", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-32", "name": "Imran Ali", "fatherName": "Ameer Muhammad Khan", "classSection": "8th", "rollNo": "217", "guardianPhone": "03118101865", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-33", "name": "Kumail haider", "fatherName": "Muhammad Javaid", "classSection": "8th", "rollNo": "200", "guardianPhone": "03040605372", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-34", "name": "Malik Rohan Abbas", "fatherName": "Imran khan", "classSection": "8th", "rollNo": "205", "guardianPhone": "+971554159960", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-35", "name": "Mohsin Raza", "fatherName": "Ghulam Raza", "classSection": "8th", "rollNo": "214", "guardianPhone": "03038947611", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-36", "name": "Muhammad Abdullah Abbas", "fatherName": "Mazhar Abbas", "classSection": "8th", "rollNo": "202", "guardianPhone": "03154850572", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-37", "name": "Muhammad Ameer Mahdi", "fatherName": "Muhammad Safeen", "classSection": "8th", "rollNo": "210", "guardianPhone": "03006154313", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-38", "name": "Muhammad Baqir Mahdi", "fatherName": "Shabbir Hussain", "classSection": "8th", "rollNo": "197", "guardianPhone": "03129491214", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-39", "name": "Muhammad Daim Abbas", "fatherName": "Azhar Abbas", "classSection": "8th", "rollNo": "209", "guardianPhone": "03335624775", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-40", "name": "Muhammad Hadi Hassan", "fatherName": "Ghulam Qasim", "classSection": "8th", "rollNo": "215", "guardianPhone": "+966530776952", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-41", "name": "Muhammad Hussain Mahdi", "fatherName": "Mukhtar Hussain", "classSection": "8th", "rollNo": "196", "guardianPhone": "03235327774", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-42", "name": "Muhammad ibrahim raza", "fatherName": "Saira batool", "classSection": "8th", "rollNo": "212", "guardianPhone": "03185752792", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-43", "name": "Muhammad jawad", "fatherName": "Imran ul hasan", "classSection": "8th", "rollNo": "219", "guardianPhone": "+9647700081745", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-44", "name": "Qalab Abbas", "fatherName": "Faisal abbas", "classSection": "8th", "rollNo": "218", "guardianPhone": "03486328839", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-45", "name": "Rohan Ali Mukhtar", "fatherName": "Mukhtar Ali", "classSection": "8th", "rollNo": "208", "guardianPhone": "03344492879", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-46", "name": "Shanawar Abbas", "fatherName": "Shahzad Shafi", "classSection": "8th", "rollNo": "199", "guardianPhone": "03348752850", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-47", "name": "Syed Ali Hussaini", "fatherName": "Syed Hassan Abbas Shah", "classSection": "8th", "rollNo": "201", "guardianPhone": "03180512285", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-48", "name": "Syed Muhammad Hassan Raza", "fatherName": "Syed Zulfiqar Haider", "classSection": "8th", "rollNo": "206", "guardianPhone": "03055994244", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-49", "name": "Syed Muhammad Jahania Ali", "fatherName": "Ali Raza", "classSection": "8th", "rollNo": "207", "guardianPhone": "03440692465", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-50", "name": "Syef jaffar ali asghar naqvi", "fatherName": "Syed ali wajdan", "classSection": "8th", "rollNo": "307", "guardianPhone": "03216199472", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-51", "name": "Turab Hussain", "fatherName": "Asif Mahmood", "classSection": "8th", "rollNo": "216", "guardianPhone": "03367507561", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-52", "name": "Wajahat Ali", "fatherName": "Ghulam raza", "classSection": "8th", "rollNo": "220", "guardianPhone": "03163430512", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-53", "name": "Wasi haider", "fatherName": "Muhammad taqi jaffari", "classSection": "8th", "rollNo": "306", "guardianPhone": "03327587765", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-54", "name": "Zabib Raza", "fatherName": "Muhammad Ramdan", "classSection": "8th", "rollNo": "203", "guardianPhone": "03006053174", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-55", "name": "Tawasal Ali Raza", "fatherName": "Abrar Hussain", "classSection": "9th B", "rollNo": "167", "guardianPhone": "03335775616", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-56", "name": "Ali Abbas", "fatherName": "Shehbaz Hussain", "classSection": "9th A", "rollNo": "180", "guardianPhone": "03070662645", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-57", "name": "Ali Haider", "fatherName": "Hasnain Haider", "classSection": "9th A", "rollNo": "187", "guardianPhone": "03445266714", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-58", "name": "Hassan Abbas", "fatherName": "Nadeem Hussain", "classSection": "9th A", "rollNo": "191", "guardianPhone": "03005047426", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-59", "name": "Muhammad Abbas", "fatherName": "Shehbaz Hussain", "classSection": "9th A", "rollNo": "192", "guardianPhone": "03070662645", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-60", "name": "Muhammad Abuzar Mehdi", "fatherName": "Asif Ali", "classSection": "9th A", "rollNo": "181", "guardianPhone": "03145074572", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-61", "name": "Muhammad Ali", "fatherName": "Muhammad Tariq", "classSection": "9th A", "rollNo": "298", "guardianPhone": "03007267765", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-62", "name": "Muhammad Aoun Niaz", "fatherName": "Irfan Niaz", "classSection": "9th A", "rollNo": "193", "guardianPhone": "03310444514", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-63", "name": "Muhammad Hussain Awan", "fatherName": "Muhammad Waseem Awan", "classSection": "9th A", "rollNo": "185", "guardianPhone": "03429550398", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-64", "name": "Muhammad Miqdad Mehdi", "fatherName": "Zulfiqar ali khan", "classSection": "9th A", "rollNo": "182", "guardianPhone": "03401368972", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-65", "name": "Syed Kumail Mehdi", "fatherName": "Syed Nazar Abbas", "classSection": "9th A", "rollNo": "188", "guardianPhone": "03075056556", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-66", "name": "Syed Muhammad Ali Naqvi", "fatherName": "Syed Fida Hussain Naqvi", "classSection": "9th A", "rollNo": "184", "guardianPhone": "+447367493756", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-67", "name": "Syed Muhammad Ammar Nasir Shah", "fatherName": "Nasir Raza Shah", "classSection": "9th A", "rollNo": "183", "guardianPhone": "03025318039", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-68", "name": "Syed Muhammad Dayan Haider", "fatherName": "Syed Muhammad Abbas Shah", "classSection": "9th A", "rollNo": "189", "guardianPhone": "03325937231", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-69", "name": "Syed Muhammad Muntazir Mahdi", "fatherName": "Basharat Hussain Shah", "classSection": "9th A", "rollNo": "186", "guardianPhone": "03435153119", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-70", "name": "Dabeer Abbas Haider", "fatherName": "Muhammad Nasar", "classSection": "9th B", "rollNo": "165", "guardianPhone": "03341849786", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-71", "name": "Ezan Ali Haider", "fatherName": "Mukhtar Haider", "classSection": "9th B", "rollNo": "171", "guardianPhone": "03150692428", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-72", "name": "Farhan Haider", "fatherName": "Irfan Abbas", "classSection": "9th B", "rollNo": "162", "guardianPhone": "03027979327", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-73", "name": "Hussain Abbas", "fatherName": "Fataah Muhammad", "classSection": "9th B", "rollNo": "160", "guardianPhone": "03407869514", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-74", "name": "Joun Ali Raza", "fatherName": "Mushtaq Haider Saqi", "classSection": "9th B", "rollNo": "176", "guardianPhone": "03235936372", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-75", "name": "Muhammad Abbas Raza", "fatherName": "Muhammad Kamran", "classSection": "9th B", "rollNo": "168", "guardianPhone": "03115736372", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-76", "name": "Muhammad Ghayour Abbas", "fatherName": "Kashif Raza", "classSection": "9th B", "rollNo": "173", "guardianPhone": "03700347514", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-77", "name": "Muhammad Hadi", "fatherName": "Imran Ali Haider", "classSection": "9th B", "rollNo": "161", "guardianPhone": "03455314935", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-78", "name": "Muhammad Ibrahim", "fatherName": "Javaid Hassan", "classSection": "9th B", "rollNo": "174", "guardianPhone": "03331503412", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-79", "name": "Muhammad Mashad Raza", "fatherName": "Naeem Abbas", "classSection": "9th B", "rollNo": "166", "guardianPhone": "03700913454", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-80", "name": "Muntazir Mahdi", "fatherName": "Muhammad Javaid", "classSection": "9th B", "rollNo": "170", "guardianPhone": "03040605372", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-81", "name": "Najeeb Ali", "fatherName": "Imam Bakhsh", "classSection": "9th B", "rollNo": "177", "guardianPhone": "03417866424", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-82", "name": "Syed Daniyal Haider", "fatherName": "Nasir Abbas Shah", "classSection": "9th B", "rollNo": "178", "guardianPhone": "03445756328", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-83", "name": "Syed Malik Ashter", "fatherName": "Syed Adnan Anwar", "classSection": "9th B", "rollNo": "309", "guardianPhone": "03212990283", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-84", "name": "Syed Muhammad Ali Naqi Naqvi", "fatherName": "Syed Mudassar Hussain Shah", "classSection": "9th B", "rollNo": "297", "guardianPhone": "+9647862411677", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-85", "name": "Syed Muhammad Nad-e-Ali", "fatherName": "Kanwal Abbas", "classSection": "9th B", "rollNo": "172", "guardianPhone": "03017171171", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-86", "name": "Syed Muhammad Raza Bukhari", "fatherName": "Syed Bilal Ahmed Bukhari", "classSection": "9th B", "rollNo": "175", "guardianPhone": "03001412120", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-87", "name": "Rameez UL Hassan", "fatherName": "Amil Khan", "classSection": "9th A", "rollNo": "190", "guardianPhone": "03096512143", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-88", "name": "Abuzar Ali", "fatherName": "Ghulam Jabir", "classSection": "10th A", "rollNo": "284", "guardianPhone": "03455575705", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-89", "name": "Adan Raza", "fatherName": "Muhammad Tufail", "classSection": "10th A", "rollNo": "290", "guardianPhone": "03016422066", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-90", "name": "Ali Abbas", "fatherName": "Khuda Bakhsh", "classSection": "10th A", "rollNo": "136", "guardianPhone": "03004801939", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-91", "name": "Ali Haider", "fatherName": "Muhammad Jahangir", "classSection": "10th A", "rollNo": "139", "guardianPhone": "03135133889", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-92", "name": "Ali Haider(bhatti)", "fatherName": "Zaheer ul Deen Babar", "classSection": "10th A", "rollNo": "140", "guardianPhone": "03235252861", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-93", "name": "Haider Sultan", "fatherName": "Chaudry Wajid Ali Khan", "classSection": "10th A", "rollNo": "286", "guardianPhone": "03155472081", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-94", "name": "Hassan Ali Raza", "fatherName": "Muhammad Mohsin Atta", "classSection": "10th A", "rollNo": "288", "guardianPhone": "03058381844", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-95", "name": "Hussain Mahdi", "fatherName": "Iftikhar Ahmad Malik", "classSection": "10th A", "rollNo": "151", "guardianPhone": "03455965012", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-96", "name": "Kumail Abbas", "fatherName": "Muhammad Ali Shahid", "classSection": "10th A", "rollNo": "142", "guardianPhone": "03014036014", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-97", "name": "Maisham Nasir", "fatherName": "Nasir Abbas", "classSection": "10th A", "rollNo": "147", "guardianPhone": "03452425372", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-98", "name": "Mateen Haider", "fatherName": "Arshad Hussain", "classSection": "10th A", "rollNo": "155", "guardianPhone": "03336847052", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-99", "name": "Muhammad Ali", "fatherName": "Nasir Hussain", "classSection": "10th A", "rollNo": "149", "guardianPhone": "03475184134", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-100", "name": "Muhammad Ali Kumail", "fatherName": "Mashkoor Hussain", "classSection": "10th A", "rollNo": "289", "guardianPhone": "03025110856", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-101", "name": "Muhammad Ali Mehdi", "fatherName": "Sultan Fatah Ali Khan", "classSection": "10th A", "rollNo": "285", "guardianPhone": "03315980777", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-102", "name": "Muhammad Danish", "fatherName": "Ali Bakhsh", "classSection": "10th A", "rollNo": "154", "guardianPhone": "03369578614", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-103", "name": "Muhammad Eqan Haider", "fatherName": "Arshad Hussain", "classSection": "10th A", "rollNo": "287", "guardianPhone": "03337691572", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-104", "name": "Muhammad Hussain Tarar", "fatherName": "Shahid Ikram Tarar", "classSection": "10th A", "rollNo": "148", "guardianPhone": "03207051548", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-105", "name": "Muhammad Konain Haider", "fatherName": "Akhtar Abbas", "classSection": "10th A", "rollNo": "313", "guardianPhone": "03345042114", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-106", "name": "Muhammad Qaswar Mahdi", "fatherName": "Tasawwar Abbas", "classSection": "10th A", "rollNo": "152", "guardianPhone": "03065228739", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-107", "name": "Muhmmad Qasim Sajjad", "fatherName": "Muhmmad Ahsan Sajjad Malik", "classSection": "10th A", "rollNo": "153", "guardianPhone": "03335486063", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-108", "name": "Shanwar Sultan", "fatherName": "Amir Sultan", "classSection": "10th A", "rollNo": "310", "guardianPhone": "03169339974", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-109", "name": "Syed Ali Abbas", "fatherName": "Aftab Hussain Shah", "classSection": "10th A", "rollNo": "137", "guardianPhone": "03008742972", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-110", "name": "Syed Muhammad Ashaf", "fatherName": "Syed Ghayour Abbas", "classSection": "10th A", "rollNo": "138", "guardianPhone": "03215000460", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-111", "name": "Syed Muhammad Kumail Abbas", "fatherName": "Shafaqat Hussain Shah", "classSection": "10th A", "rollNo": "141", "guardianPhone": "03035511251", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-112", "name": "Syed Muhammad Meesum", "fatherName": "Syed Amjad Hussain Shah", "classSection": "10th A", "rollNo": "156", "guardianPhone": "03365787465", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-113", "name": "Taqi Abbas", "fatherName": "Tanveer Hussian", "classSection": "10th A", "rollNo": "150", "guardianPhone": "03335924927", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-114", "name": "Zair Ali Waris", "fatherName": "Ishaq Ahmad", "classSection": "10th A", "rollNo": "146", "guardianPhone": "03455851411", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-115", "name": "Ali Hasnain", "fatherName": "Amanat Ali", "classSection": "11th", "rollNo": "299", "guardianPhone": "03017951876", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-116", "name": "Muhammad Arsalan Abbas", "fatherName": "Qamar Abbas", "classSection": "11th", "rollNo": "301", "guardianPhone": "03015796070", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-117", "name": "Muhammad Massoom", "fatherName": "Kauthar Abbas", "classSection": "11th", "rollNo": "300", "guardianPhone": "03069262512", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-118", "name": "Muhammad Sadis Masoom Ali", "fatherName": "Irfan Ali", "classSection": "11th", "rollNo": "159", "guardianPhone": "03008753009", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-119", "name": "Muhammad ZESHAN Ahmed", "fatherName": "Imtiaz Hussain", "classSection": "11th", "rollNo": "281", "guardianPhone": "03051907734", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-120", "name": "Syed Ahmed Hassan Mehdi", "fatherName": "Sakhawat Hussain Shah", "classSection": "11th", "rollNo": "304", "guardianPhone": "03345889943", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-121", "name": "Syed Muhammad Sahil Abbas", "fatherName": "Syed Saqalain Abbas shah", "classSection": "11th", "rollNo": "303", "guardianPhone": "03475318579", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-122", "name": "Syed Muhammad Zamin Abbas", "fatherName": "Syed Faiz Ali Shah", "classSection": "11th", "rollNo": "302", "guardianPhone": "03005394327", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-123", "name": "Syed Mutahir Ali Shah", "fatherName": "Syed Mohsin Ali Shah", "classSection": "11th", "rollNo": "158", "guardianPhone": "03429584044", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-124", "name": "Farrukh Raza", "fatherName": "Khairat Hussain Shahid", "classSection": "12th", "rollNo": "129", "guardianPhone": "03012135401", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-125", "name": "Hussain Kamil", "fatherName": "Abid Hussain", "classSection": "12th", "rollNo": "130", "guardianPhone": "03457555159", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-126", "name": "Muhammad Ali Mushtaq", "fatherName": "Muhammad Kazim Abbas", "classSection": "12th", "rollNo": "134", "guardianPhone": "03025110856", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-127", "name": "Muhammad Kazim Mehdi", "fatherName": "Mukhtar Hussain", "classSection": "12th", "rollNo": "126", "guardianPhone": "03334050586", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-128", "name": "Mukhtar Ali", "fatherName": "Khan Muhammad", "classSection": "12th", "rollNo": "127", "guardianPhone": "03041185436", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-129", "name": "Syed Ali Mujtaba Kazmi", "fatherName": "Syed Shafaqat HussainShah Kazmi", "classSection": "12th", "rollNo": "133", "guardianPhone": "03338516726", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-130", "name": "Syed Darain Abbas", "fatherName": "Nasir Abbas Shah", "classSection": "12th", "rollNo": "132", "guardianPhone": "03445756328", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-131", "name": "Syed Muhammad Taqi Naqvi", "fatherName": "Syed Waheed Haider Shah", "classSection": "12th", "rollNo": "128", "guardianPhone": "03085927412", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-132", "name": "Syed Muhammad Zain-Ul-Abidin", "fatherName": "Nisar Abbas", "classSection": "12th", "rollNo": "305", "guardianPhone": "03130990000", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-133", "name": "Syed Sabih ul Hassan Sherazi", "fatherName": "Syed Shakeel Abbas Shah", "classSection": "12th", "rollNo": "135", "guardianPhone": "03018501484", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"},
      {"id": "std-134", "name": "Tasveer Abbas Shah", "fatherName": "Zakir Hussain Shah", "classSection": "12th", "rollNo": "131", "guardianPhone": "03445628405", "notes": "", "createdAt": "2026-11-09T13:27:00.000Z"}
    ],
    violations: [
      // 6th A (Ultra, Extreme, High, Medium, Low)
      { id: 'v-t1', studentId: 'std-1', studentName: 'Abid Abdullah', classSection: '6th', details: 'Fighting in playground during break.', severity: 'High', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-28T10:15:00.000Z' },
      { id: 'v-t2', studentId: 'std-2', studentName: 'Adnan Haider', classSection: '6th', details: 'Arrived 20 minutes late without parent note.', severity: 'Low', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-27T08:25:00.000Z' },
      { id: 'v-t16', studentId: 'std-3', studentName: 'Ali Hasnain Hamdani', classSection: '6th', details: 'Severe misconduct and physical altercation in corridor.', severity: 'Ultra', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-29T04:10:00.000Z' },
      { id: 'v-t17', studentId: 'std-4', studentName: 'Aon Abbas', classSection: '6th', details: 'Repeated disruption during science lecture.', severity: 'Extreme', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-26T11:20:00.000Z' },
      { id: 'v-t18', studentId: 'std-5', studentName: 'Muhammad Hashim Raza', classSection: '6th', details: 'Incomplete uniform and missing tie.', severity: 'Medium', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-24T08:30:00.000Z' },

      // 7th A (Ultra, Extreme, High, Medium, Low)
      { id: 'v-t3', studentId: 'std-11', studentName: 'Asad Abbas', classSection: '7th', details: 'Repeated classroom disruption and arguing with teacher.', severity: 'Extreme', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-28T09:40:00.000Z' },
      { id: 'v-t4', studentId: 'std-12', studentName: 'Ayan Haider', classSection: '7th', details: 'Incomplete homework for 3 consecutive days.', severity: 'Medium', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-24T11:00:00.000Z' },
      { id: 'v-t19', studentId: 'std-13', studentName: 'Essa Raza', classSection: '7th', details: 'Damaging classroom window latch.', severity: 'Ultra', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-29T03:45:00.000Z' },
      { id: 'v-t20', studentId: 'std-14', studentName: 'Haider Ali', classSection: '7th', details: 'Using unauthorized mobile device in class.', severity: 'High', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-25T10:15:00.000Z' },
      { id: 'v-t21', studentId: 'std-15', studentName: 'Kamran Ashfaq', classSection: '7th', details: 'Late to morning assembly.', severity: 'Low', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-21T08:05:00.000Z' },

      // 8th A (Ultra, Extreme, High, Medium, Low)
      { id: 'v-t5', studentId: 'std-30', studentName: 'Ali Basil', classSection: '8th', details: 'Damaging school furniture and physical altercation.', severity: 'Ultra', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-29T05:30:00.000Z' },
      { id: 'v-t6', studentId: 'std-31', studentName: 'Ali Hassan', classSection: '8th', details: 'Leaving classroom without hall pass.', severity: 'Low', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-22T10:10:00.000Z' },
      { id: 'v-t22', studentId: 'std-32', studentName: 'Imran Ali', classSection: '8th', details: 'Cheating attempt during monthly quiz.', severity: 'Extreme', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-27T11:45:00.000Z' },
      { id: 'v-t23', studentId: 'std-33', studentName: 'Kumail haider', classSection: '8th', details: 'Disrespectful behavior toward monitor.', severity: 'High', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-26T09:30:00.000Z' },
      { id: 'v-t24', studentId: 'std-34', studentName: 'Malik Rohan Abbas', classSection: '8th', details: 'Eating inside computer room.', severity: 'Medium', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-19T12:15:00.000Z' },

      // 9th Computer B
      { id: 'v-t7', studentId: 'std-55', studentName: 'Tawasal Ali Raza', classSection: '9th B', details: 'Using smartphone inside computer lab despite explicit ban.', severity: 'High', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-27T11:30:00.000Z' },

      // 9th Bio A (Ultra, High, Medium, Low)
      { id: 'v-t8', studentId: 'std-56', studentName: 'Ali Abbas', classSection: '9th A', details: 'Disrespectful language directed at lab assistant.', severity: 'High', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-26T09:00:00.000Z' },
      { id: 'v-t9', studentId: 'std-57', studentName: 'Ali Haider', classSection: '9th A', details: 'Inappropriate uniform during morning assembly.', severity: 'Medium', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-18T08:15:00.000Z' },
      { id: 'v-t25', studentId: 'std-58', studentName: 'Hassan Abbas', classSection: '9th A', details: 'Breaking biology lab glassware intentionally.', severity: 'Ultra', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-28T13:15:00.000Z' },
      { id: 'v-t26', studentId: 'std-59', studentName: 'Muhammad Abbas', classSection: '9th A', details: 'Forgot practical notebook.', severity: 'Low', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-23T10:40:00.000Z' },

      // 9th Bio B (Ultra, Extreme, Medium, Low)
      { id: 'v-t10', studentId: 'std-70', studentName: 'Dabeer Abbas Haider', classSection: '9th B', details: 'Severe misconduct and bullying junior student.', severity: 'Ultra', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-28T12:00:00.000Z' },
      { id: 'v-t27', studentId: 'std-71', studentName: 'Ezan Ali Haider', classSection: '9th B', details: 'Leaving campus early without gate pass.', severity: 'Extreme', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-27T12:30:00.000Z' },
      { id: 'v-t28', studentId: 'std-72', studentName: 'Farhan Haider', classSection: '9th B', details: 'Talking loudly in library.', severity: 'Low', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-20T11:10:00.000Z' },

      // 9th Computer A
      { id: 'v-t11', studentId: 'std-87', studentName: 'Rameez UL Hassan', classSection: '9th A', details: 'Tampering with lab workstation settings.', severity: 'Medium', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-25T10:45:00.000Z' },

      // 10th A (Ultra, Extreme, High, Medium, Low)
      { id: 'v-t12', studentId: 'std-88', studentName: 'Abuzar Ali', classSection: '10th A', details: 'Skipping afternoon lecture without permission.', severity: 'Extreme', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-27T13:10:00.000Z' },
      { id: 'v-t13', studentId: 'std-89', studentName: 'Adan Raza', classSection: '10th A', details: 'Talking loudly during exam prep.', severity: 'Low', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-10T09:20:00.000Z' },
      { id: 'v-t29', studentId: 'std-90', studentName: 'Ali Abbas', classSection: '10th A', details: 'Possession of prohibited item on campus.', severity: 'Ultra', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-29T06:00:00.000Z' },
      { id: 'v-t30', studentId: 'std-91', studentName: 'Ali Haider', classSection: '10th A', details: 'Repeatedly disturbing chemistry class.', severity: 'High', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-26T10:05:00.000Z' },
      { id: 'v-t31', studentId: 'std-92', studentName: 'Ali Haider(bhatti)', classSection: '10th A', details: 'Late submission of assignment.', severity: 'Medium', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-22T09:50:00.000Z' },

      // 11TH A (Extreme, High, Medium, Low)
      { id: 'v-t14', studentId: 'std-115', studentName: 'Ali Hasnain', classSection: '11th', details: 'Refusal to follow discipline instructions.', severity: 'High', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-26T11:50:00.000Z' },
      { id: 'v-t32', studentId: 'std-116', studentName: 'Muhammad Arsalan Abbas', classSection: '11th', details: 'Verbal altercation with senior prefect.', severity: 'Extreme', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-28T11:15:00.000Z' },
      { id: 'v-t33', studentId: 'std-117', studentName: 'Muhammad Massoom', classSection: '11th', details: 'Missing lab coat during practical.', severity: 'Low', memberId: 'usr-member-1', memberName: 'Sir Tariq Mehmood', memberRole: 'Member', timestamp: '2026-11-24T09:10:00.000Z' },

      // 12th A (Ultra, High, Medium, Low)
      { id: 'v-t15', studentId: 'std-124', studentName: 'Farrukh Raza', classSection: '12th', details: 'Defacing notice board in senior wing.', severity: 'Medium', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-23T10:05:00.000Z' },
      { id: 'v-t34', studentId: 'std-125', studentName: 'Hussain Kamil', classSection: '12th', details: 'Organized walkout from test session.', severity: 'Ultra', memberId: 'usr-admin-1', memberName: 'Principal Muhammad Ali Hamdani', memberRole: 'Admin', timestamp: '2026-11-28T14:00:00.000Z' },
      { id: 'v-t35', studentId: 'std-126', studentName: 'Muhammad Ali Mushtaq', classSection: '12th', details: 'Using phone during physics lecture.', severity: 'High', memberId: 'usr-member-2', memberName: 'Madam Sadia Parveen', memberRole: 'Member', timestamp: '2026-11-26T12:40:00.000Z' }
    ],
    issues: [
      {
        id: 'iss-1',
        title: 'Library reading hall AC not cooling during afternoon study hours',
        description: 'The library central indoor unit in the main reading hall stopped functioning properly and makes humming noise.',
        category: 'Facilities',
        priority: 'High',
        status: 'solved',
        creatorId: 'usr-admin-1',
        creatorName: 'Principal Muhammad Ali Hamdani',
        creatorRole: 'Admin',
        createdAt: '2026-11-19T09:00:00.000Z',
        solvedAt: '2026-11-20T14:30:00.000Z',
        solvedById: 'usr-admin-1',
        solvedByName: 'Principal Muhammad Ali Hamdani',
        solvedByRole: 'Admin',
        efforts: [
          {
            id: 'eff-1',
            memberId: 'usr-admin-1',
            memberName: 'Principal Muhammad Ali Hamdani',
            memberRole: 'Admin',
            text: 'HVAC technician inspected the indoor unit and replaced the faulty run capacitor. AC running cold now.',
            timestamp: '2026-11-20T14:20:00.000Z'
          }
        ]
      },
      {
        id: 'iss-2',
        title: '2nd Floor boys washroom hygiene and water tap leakage',
        description: 'Sanitary conditions need immediate chemical wash and two flush valves require plumbing overhaul before noon.',
        category: 'Hygiene & Facilities',
        priority: 'High',
        status: 'unsolved',
        creatorId: 'usr-member-2',
        creatorName: 'Madam Sadia Parveen',
        creatorRole: 'Member',
        createdAt: '2026-11-21T08:15:00.000Z',
        solvedAt: null,
        solvedById: null,
        solvedByName: null,
        solvedByRole: null,
        efforts: [
          {
            id: 'eff-2',
            memberId: 'usr-member-2',
            memberName: 'Madam Sadia Parveen',
            memberRole: 'Member',
            text: 'Notified custodial supervisor and inspected the floor personally. Maintenance vendor called.',
            timestamp: '2026-11-21T08:45:00.000Z'
          }
        ]
      },
      {
        id: 'iss-3',
        title: 'Morning assembly late arrivals by 9th and 10th grade students',
        description: 'Over 25 students consistently arrive after 8:00 AM, missing the morning national anthem and discipline briefing.',
        category: 'Punctuality',
        priority: 'High',
        status: 'unsolved',
        creatorId: 'usr-member-1',
        creatorName: 'Sir Tariq Mehmood',
        creatorRole: 'Member',
        createdAt: '2026-11-20T07:45:00.000Z',
        solvedAt: null,
        solvedById: null,
        solvedByName: null,
        solvedByRole: null,
        efforts: [
          {
            id: 'eff-3',
            memberId: 'usr-member-1',
            memberName: 'Sir Tariq Mehmood',
            memberRole: 'Member',
            text: 'Stationed senior student prefects at main gate with gate register to record exact arrival times.',
            timestamp: '2026-11-20T08:10:00.000Z'
          },
          {
            id: 'eff-4',
            memberId: 'usr-admin-1',
            memberName: 'Principal Muhammad Ali Hamdani',
            memberRole: 'Admin',
            text: 'Sent automated SMS broadcast to all parents regarding gate closure at 8:05 AM strictly.',
            timestamp: '2026-11-20T11:00:00.000Z'
          }
        ]
      },
      {
        id: 'iss-4',
        title: 'Physics & Computer Lab digital projector bulb replacement',
        description: 'Lab projector lamp burned out during morning class lecture. Replacement bulb needed for multimedia demonstrations.',
        category: 'Academics & IT',
        priority: 'Medium',
        status: 'solved',
        creatorId: 'usr-admin-1',
        creatorName: 'Principal Muhammad Ali Hamdani',
        creatorRole: 'Admin',
        createdAt: '2026-11-18T10:00:00.000Z',
        solvedAt: '2026-11-19T11:30:00.000Z',
        solvedById: 'usr-admin-1',
        solvedByName: 'Principal Muhammad Ali Hamdani',
        solvedByRole: 'Admin',
        efforts: [
          {
            id: 'eff-5',
            memberId: 'usr-member-1',
            memberName: 'Sir Tariq Mehmood',
            memberRole: 'Member',
            text: 'Tested HDMI cables and confirmed bulb filament failure. Requested procurement approval.',
            timestamp: '2026-11-18T10:30:00.000Z'
          },
          {
            id: 'eff-6',
            memberId: 'usr-admin-1',
            memberName: 'Principal Muhammad Ali Hamdani',
            memberRole: 'Admin',
            text: 'Authorized new projector lamp from school inventory. Technician installed and tested working.',
            timestamp: '2026-11-19T11:20:00.000Z'
          }
        ]
      }
    ],
    settings: {
      instituteName: 'Hadi Education System',
      staffPin: '1234',
      theme: 'light',
      textSize: 'normal',
      syncMode: 'Real-Time Shared'
    }
  };

  // Utilities
  function debounce(fn, waitMs) {
    let timer = null;
    return function (...args) {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timer = null;
        fn.apply(this, args);
      }, waitMs);
    };
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDateTime(isoString) {
    if (!isoString) return 'None';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) +
             ' at ' + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    } catch (e) {
      return isoString;
    }
  }

  function getRelativeDate(isoString) {
    if (!isoString) return 'Never';
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  // --- IndexedDB Offline Storage Wrapper ---
  class IDBStorage {
    constructor(dbName, version) {
      this.dbName = dbName;
      this.version = version;
      this.db = null;
    }

    async getDB() {
      if (this.db) return this.db;
      return new Promise((resolve, reject) => {
        const request = indexedDB.open(this.dbName, this.version);
        request.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains('store')) {
            db.createObjectStore('store');
          }
        };
        request.onsuccess = (e) => {
          this.db = e.target.result;
          resolve(this.db);
        };
        request.onerror = (e) => reject(e.target.error);
      });
    }

    async get(key) {
      try {
        const db = await this.getDB();
        return new Promise((resolve, reject) => {
          const tx = db.transaction('store', 'readonly');
          const st = tx.objectStore('store');
          const req = st.get(key);
          req.onsuccess = () => resolve(req.result);
          req.onerror = () => reject(req.error);
        });
      } catch (err) {
        return null;
      }
    }

    async set(key, val) {
      try {
        const db = await this.getDB();
        return new Promise((resolve, reject) => {
          const tx = db.transaction('store', 'readwrite');
          const st = tx.objectStore('store');
          const req = st.put(val, key);
          req.onsuccess = () => resolve(true);
          req.onerror = () => reject(req.error);
        });
      } catch (err) {
        return false;
      }
    }
  }

  const idbStorage = new IDBStorage(DB_NAME, DB_VERSION);

  // --- Collaborative Real-Time State Store ---
  class CollaborativeStore {
    constructor() {
      this.data = this.loadFromStorage();
      this.studentMap = new Map();
      this.violationsByStudent = new Map();
      this.metricsCache = new Map();

      this.rebuildIndices();
      this.debouncedSave = debounce(() => this.commitToDisk(), 250);

      this.initRealtimeSync();
      this.hydrateFromIndexedDB();
    }

    loadFromStorage() {
      try {
        localStorage.removeItem('hes_discipline_tracker_v4');
        localStorage.removeItem('hes_discipline_tracker_v5_schooliee');
        localStorage.removeItem('hes_discipline_tracker_v6_schooliee');
        localStorage.removeItem('hes_discipline_tracker_v7_schooliee');
        localStorage.removeItem('hes_discipline_tracker_v8_schooliee');
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed && Array.isArray(parsed.students) && Array.isArray(parsed.issues)) {
            return parsed;
          }
        }
      } catch (e) {
        console.warn('LocalStorage error:', e);
      }
      return JSON.parse(JSON.stringify(INITIAL_SEED));
    }

    async hydrateFromIndexedDB() {
      try {
        const idbData = await idbStorage.get('tracker_payload');
        if (idbData && Array.isArray(idbData.students) && idbData.students.length > 0) {
          this.data = idbData;
          this.rebuildIndices();
          if (window.appController) {
            window.appController.renderAll();
          }
        } else {
          idbStorage.set('tracker_payload', this.data);
        }
      } catch (e) {
        console.error('IDB Hydrate error:', e);
      }
    }

    initRealtimeSync() {
      // BroadcastChannel multi-client instant synchronization
      if (syncChannel) {
        syncChannel.onmessage = (event) => {
          if (event.data && event.data.type === 'SYNC_UPDATE') {
            this.handleRemoteSync(event.data.payload, event.data.action);
          }
        };
      }

      // Storage event multi-window fallback
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY && e.newValue) {
          try {
            const parsed = JSON.parse(e.newValue);
            this.handleRemoteSync(parsed, 'Storage Sync');
          } catch (err) {}
        }
      }, { passive: true });
    }

    broadcastUpdate(actionName) {
      if (syncChannel) {
        try {
          syncChannel.postMessage({
            type: 'SYNC_UPDATE',
            action: actionName,
            payload: this.data,
            timestamp: Date.now()
          });
        } catch (e) {
          console.warn('Broadcast sync error:', e);
        }
      }
    }

    handleRemoteSync(remoteData, actionName) {
      if (!remoteData || !Array.isArray(remoteData.students)) return;
      this.data = remoteData;
      this.rebuildIndices();
      idbStorage.set('tracker_payload', remoteData);
      if (window.appController) {
        window.appController.renderAll();
        showToast(`Sync: ${actionName || 'Updated remotely'}`, 'info');
      }
    }

    commitToDisk() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
        idbStorage.set('tracker_payload', this.data);
      } catch (e) {
        console.error('Error saving state:', e);
      }
    }

    save(actionName = 'Data updated') {
      this.commitToDisk();
      this.broadcastUpdate(actionName);
    }

    rebuildIndices() {
      this.studentMap.clear();
      this.violationsByStudent.clear();
      this.metricsCache.clear();

      const defaultFathers = {
        'std-1': 'Tariq Mehmood',
        'std-2': 'Ghulam Raza',
        'std-3': 'Naseer Ahmed',
        'std-4': 'Tariq Jameel',
        'std-5': 'Dr. Sajid Ali',
        'std-6': 'Noor Muhammad',
        'std-7': 'Asadullah Khan',
        'std-8': 'Mujtaba Hussain',
        'std-9': 'Abdul Rasheed',
        'std-10': 'Akhtar Abbas'
      };

      const students = this.data.students || [];
      for (let i = 0; i < students.length; i++) {
        const s = students[i];
        if (!s.fatherName) {
          s.fatherName = defaultFathers[s.id] || (s.name ? 'Father of ' + s.name.split(' ')[0] : 'Guardian');
        }
        if (s.classSection === '10th-A') s.classSection = '10';
        else if (s.classSection === '10th-B') s.classSection = '10(arts)';
        else if (s.classSection === '9th-A') s.classSection = '9A';
        else if (s.classSection === '9th-B') s.classSection = '9B';
        else if (s.classSection === '8th-A' || s.classSection === '8th-B') s.classSection = '8';
        else if (s.classSection === '7th-A' || s.classSection === '7th-B') s.classSection = '7';

        this.studentMap.set(s.id, s);
        this.violationsByStudent.set(s.id, []);
      }

      const violations = this.data.violations || [];
      for (let i = 0; i < violations.length; i++) {
        const v = violations[i];
        if (this.violationsByStudent.has(v.studentId)) {
          this.violationsByStudent.get(v.studentId).push(v);
        } else {
          this.violationsByStudent.set(v.studentId, [v]);
        }
      }

      for (let i = 0; i < students.length; i++) {
        this.computeAndCacheMetrics(students[i].id);
      }
    }

    computeAndCacheMetrics(studentId) {
      const vList = this.violationsByStudent.get(studentId) || [];
      let totalPoints = 0;
      let lastViolationDate = null;
      let lastSeverity = null;

      // Sort by timestamp descending to find latest incident
      const sorted = [...vList].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

      for (let i = 0; i < sorted.length; i++) {
        const v = sorted[i];
        const conf = SEVERITY_CONFIG[v.severity] || SEVERITY_CONFIG.Medium;
        totalPoints += conf.points;
        if (!lastViolationDate) {
          lastViolationDate = v.timestamp;
          lastSeverity = v.severity;
        }
      }

      const scorePercentage = Math.min(100, Math.round(totalPoints));

      let status = 'Safe';
      let statusClass = 'sev-safe';
      let barColor = '#10B981';

      if (scorePercentage >= 85) {
        status = 'Ultra';
        statusClass = 'sev-ultra-badge';
        barColor = '#581C87';
      } else if (scorePercentage >= 55) {
        status = 'Extreme';
        statusClass = 'sev-extreme-badge';
        barColor = '#EF4444';
      } else if (scorePercentage >= 30) {
        status = 'High';
        statusClass = 'sev-high-badge';
        barColor = '#F97316';
      } else if (scorePercentage >= 15) {
        status = 'Medium';
        statusClass = 'sev-medium-badge';
        barColor = '#F59E0B';
      } else if (scorePercentage > 0) {
        status = 'Low';
        statusClass = 'sev-low-badge';
        barColor = '#10B981';
      }

      const metricObj = {
        totalViolations: vList.length,
        totalPoints,
        scorePercentage,
        status,
        statusClass,
        barColor,
        lastViolationDate,
        lastSeverity
      };

      this.metricsCache.set(studentId, metricObj);
      return metricObj;
    }

    getStudents() {
      return this.data.students || [];
    }

    getStudent(id) {
      return this.studentMap.get(id);
    }

    getViolations() {
      return this.data.violations || [];
    }

    getStudentViolations(studentId) {
      return this.violationsByStudent.get(studentId) || [];
    }

    getStudentMetrics(studentId) {
      return this.metricsCache.get(studentId) || this.computeAndCacheMetrics(studentId);
    }

    addStudent(student) {
      const newStudent = {
        id: 'std-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        name: student.name.trim(),
        fatherName: (student.fatherName || '').trim(),
        classSection: student.classSection.trim(),
        rollNo: (student.rollNo || '').trim(),
        guardianPhone: (student.guardianPhone || '').trim(),
        notes: (student.notes || '').trim(),
        createdAt: new Date().toISOString()
      };
      this.data.students.unshift(newStudent);
      this.studentMap.set(newStudent.id, newStudent);
      this.violationsByStudent.set(newStudent.id, []);
      this.computeAndCacheMetrics(newStudent.id);
      this.save(`New student added: ${newStudent.name}`);
      return newStudent;
    }

    updateStudent(id, fields) {
      const student = this.studentMap.get(id);
      if (student) {
        Object.assign(student, fields);
        const idx = this.data.students.findIndex(s => s.id === id);
        if (idx !== -1) this.data.students[idx] = student;
        this.save(`Student profile updated: ${student.name}`);
        return student;
      }
      return null;
    }

    deleteStudent(id) {
      const student = this.studentMap.get(id);
      const name = student ? student.name : 'Student';
      this.data.students = this.data.students.filter(s => s.id !== id);
      this.data.violations = this.data.violations.filter(v => v.studentId !== id);
      this.studentMap.delete(id);
      this.violationsByStudent.delete(id);
      this.metricsCache.delete(id);
      this.save(`Student record removed: ${name}`);
    }

    addViolation({ studentId, classSection, severity, details }) {
      const student = this.studentMap.get(studentId);
      if (!student) throw new Error('Student not found');

      const user = window.authManager.getCurrentUser();
      const newViolation = {
        id: 'v-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        studentId: student.id,
        studentName: student.name,
        classSection: classSection || student.classSection,
        severity: severity || 'Medium',
        details: details.trim(),
        memberId: user.id,
        memberName: user.name,
        memberRole: user.role,
        timestamp: new Date().toISOString()
      };

      this.data.violations.unshift(newViolation);
      if (this.violationsByStudent.has(student.id)) {
        this.violationsByStudent.get(student.id).unshift(newViolation);
      } else {
        this.violationsByStudent.set(student.id, [newViolation]);
      }

      this.computeAndCacheMetrics(student.id);
      this.save(`Violation logged for ${student.name} (${severity})`);
      return newViolation;
    }

    deleteViolation(violationId) {
      const v = this.data.violations.find(item => item.id === violationId);
      if (!v) return;
      this.data.violations = this.data.violations.filter(item => item.id !== violationId);
      const studentId = v.studentId;
      if (this.violationsByStudent.has(studentId)) {
        const arr = this.violationsByStudent.get(studentId).filter(item => item.id !== violationId);
        this.violationsByStudent.set(studentId, arr);
      }
      this.computeAndCacheMetrics(studentId);
      this.save('Violation entry removed');
    }

    // --- Issues Operations ---
    getIssues() {
      return this.data.issues || [];
    }

    getIssue(id) {
      return (this.data.issues || []).find(i => i.id === id);
    }

    addIssue({ title, description, category, priority }) {
      const user = window.authManager.getCurrentUser();
      let normalizedPriority = priority || 'Medium';
      if (normalizedPriority === 'Urgent') normalizedPriority = 'High';
      if (!['High', 'Medium', 'Low'].includes(normalizedPriority)) normalizedPriority = 'Medium';

      const newIssue = {
        id: 'iss-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        title: title.trim(),
        description: description.trim(),
        category: category || 'General Discipline',
        priority: normalizedPriority,
        status: 'unsolved',
        creatorId: user.id,
        creatorName: user.name,
        creatorRole: user.role,
        createdAt: new Date().toISOString(),
        solvedAt: null,
        solvedById: null,
        solvedByName: null,
        solvedByRole: null,
        efforts: []
      };

      this.data.issues.unshift(newIssue);
      this.save(`New issue created: ${newIssue.title}`);
      return newIssue;
    }

    addEffortToIssue(issueId, effortText) {
      const issue = this.getIssue(issueId);
      if (!issue) return null;

      const user = window.authManager.getCurrentUser();
      const newEffort = {
        id: 'eff-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        memberId: user.id,
        memberName: user.name,
        memberRole: user.role,
        text: effortText.trim(),
        timestamp: new Date().toISOString()
      };

      if (!Array.isArray(issue.efforts)) issue.efforts = [];
      issue.efforts.unshift(newEffort);
      this.save(`Effort added by ${user.name} on: ${issue.title}`);
      return newEffort;
    }

    updateEffort(issueId, effortId, newText) {
      const issue = this.getIssue(issueId);
      if (!issue || !Array.isArray(issue.efforts)) return false;
      const effort = issue.efforts.find(e => e.id === effortId);
      if (!effort) return false;

      effort.text = newText.trim();
      effort.editedAt = new Date().toISOString();
      this.save('Effort updated');
      return true;
    }

    deleteEffort(issueId, effortId) {
      const issue = this.getIssue(issueId);
      if (!issue || !Array.isArray(issue.efforts)) return false;
      issue.efforts = issue.efforts.filter(e => e.id !== effortId);
      this.save('Effort deleted');
      return true;
    }

    solveIssue(issueId) {
      const issue = this.getIssue(issueId);
      if (!issue) return false;

      const user = window.authManager.getCurrentUser();
      issue.status = 'solved';
      issue.solvedAt = new Date().toISOString();
      issue.solvedById = user.id;
      issue.solvedByName = user.name;
      issue.solvedByRole = user.role;

      this.save(`Issue marked solved: ${issue.title}`);
      return true;
    }

    reopenIssue(issueId) {
      const issue = this.getIssue(issueId);
      if (!issue) return false;

      const user = window.authManager.getCurrentUser();
      issue.status = 'unsolved';
      issue.solvedAt = null;
      issue.solvedById = null;
      issue.solvedByName = null;
      issue.solvedByRole = null;

      if (!Array.isArray(issue.efforts)) issue.efforts = [];
      issue.efforts.unshift({
        id: 'eff-' + Date.now(),
        memberId: user.id,
        memberName: user.name,
        memberRole: user.role,
        text: `Reopened issue for further institutional investigation and follow-up.`,
        timestamp: new Date().toISOString()
      });

      this.save(`Issue reopened: ${issue.title}`);
      return true;
    }

    deleteIssue(issueId) {
      if (!this.data.issues) return;
      this.data.issues = this.data.issues.filter(i => i.id !== issueId);
      this.save('Issue removed');
    }

    getQuickStats() {
      const now = Date.now();
      const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000;

      const totalStudents = (this.data.students || []).length;
      const totalViolations = (this.data.violations || []).length;

      let violationsThisWeek = 0;
      const violations = this.data.violations || [];
      for (let i = 0; i < violations.length; i++) {
        if (new Date(violations[i].timestamp).getTime() >= oneWeekAgo) {
          violationsThisWeek++;
        }
      }

      const issues = this.data.issues || [];
      const unsolvedCount = issues.filter(i => i.status === 'unsolved').length;
      const solvedCount = issues.filter(i => i.status === 'solved').length;

      const studentMetricsList = [];
      for (const [studentId, metrics] of this.metricsCache.entries()) {
        const student = this.studentMap.get(studentId);
        if (student && metrics.totalViolations > 0) {
          studentMetricsList.push({ student, metrics });
        }
      }

      // Ranking: most violations first, tie break by weighted points
      studentMetricsList.sort((a, b) => b.metrics.totalViolations - a.metrics.totalViolations || b.metrics.totalPoints - a.metrics.totalPoints);
      const top5Students = studentMetricsList.slice(0, 5);

      return {
        totalStudents,
        totalViolations,
        violationsThisWeek,
        unsolvedCount,
        solvedCount,
        top5Students
      };
    }

    getSettings() {
      return this.data.settings || INITIAL_SEED.settings;
    }

    updateSettings(newSettings) {
      this.data.settings = { ...this.data.settings, ...newSettings };
      this.save('Settings updated');
    }

    resetToDemoData() {
      this.data = JSON.parse(JSON.stringify(INITIAL_SEED));
      this.rebuildIndices();
      this.commitToDisk();
      this.broadcastUpdate('Reset to initial data');
    }
  }

  const store = new CollaborativeStore();

  // --- Severity Meter Helper (Collision-Free Tabular Output with Radiant Gradients) ---
  function getGradientBarColor(status, fallbackColor) {
    if (status === 'ULTRA') return 'linear-gradient(90deg, #9333EA 0%, #581C87 100%)';
    if (status === 'EXTREME') return 'linear-gradient(90deg, #F97316 0%, #EF4444 100%)';
    if (status === 'HIGH') return 'linear-gradient(90deg, #F59E0B 0%, #F97316 100%)';
    if (status === 'MEDIUM') return 'linear-gradient(90deg, #10B981 0%, #F59E0B 100%)';
    return 'linear-gradient(90deg, #34D399 0%, #10B981 100%)';
  }

  function renderSeverityMeter(scorePercentage, barColor, status, statusClass) {
    const clampedScore = Math.max(0, Math.min(100, scorePercentage));
    const scaleFactor = (clampedScore / 100).toFixed(3);
    const gradColor = getGradientBarColor(status, barColor);
    return `
      <div class="leader-row-meter">
        <div class="leader-meter-label">
          <span class="meter-status-pill ${statusClass}">${status}</span>
          <span class="meter-percent-num">${clampedScore}%</span>
        </div>
        <div class="meter-track" title="Cumulative Disciplinary Rating: ${clampedScore}%">
          <div class="meter-fill" style="transform: scaleX(${scaleFactor}); background: ${gradColor};"></div>
        </div>
      </div>
    `;
  }

  // --- Toast Manager ---
  function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;

    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-6px)';
      toast.style.transition = 'opacity 0.2s, transform 0.2s';
      setTimeout(() => toast.remove(), 200);
    }, 2800);
  }

  // --- Modal Helpers (Root Portal System) ---
  function openModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;

    // Close any other open modals first
    document.querySelectorAll('.modal-overlay.active').forEach(m => {
      if (m.id !== modalId) m.classList.remove('active');
    });

    el.classList.add('active');
    document.body.classList.add('modal-open');

    // Focus first input on desktop without smooth-scroll thread contention
    if (window.innerWidth > 768) {
      setTimeout(() => {
        const input = el.querySelector('input:not([type="hidden"]), select, textarea');
        if (input) input.focus({ preventScroll: true });
      }, 30);
    }
  }

  function closeModal(modalId) {
    const el = document.getElementById(modalId);
    if (!el) return;
    el.classList.remove('active');

    const anyActive = document.querySelector('.modal-overlay.active');
    if (!anyActive) {
      document.body.classList.remove('modal-open');
    }
  }

  function showConfirmModal(title, message, confirmBtnText, onConfirm) {
    const modal = document.getElementById('confirm-modal');
    if (!modal) return;

    document.getElementById('confirm-modal-title').textContent = title;
    document.getElementById('confirm-modal-message').textContent = message;
    const actionBtn = document.getElementById('confirm-modal-action-btn');
    actionBtn.textContent = confirmBtnText || 'Confirm';

    const newBtn = actionBtn.cloneNode(true);
    actionBtn.parentNode.replaceChild(newBtn, actionBtn);

    newBtn.addEventListener('click', () => {
      closeModal('confirm-modal');
      if (typeof onConfirm === 'function') onConfirm();
    });

    openModal('confirm-modal');
  }

  // --- Application Controller ---
  class AppController {
    constructor() {
      this.selectedSeverity = 'Medium';
      this.issueStatusFilter = 'all';
      this.issuePriorityFilter = 'all';
      this.issueSortBy = 'newest';
      this.issueSearchTerm = '';
      this.currentViewingIssueId = null;

      this.violationsSearchTerm = '';
      this.violationsSeverityFilter = 'all';
      this.violationsClassFilter = 'all';
      this.violationsRankFilter = 'all';
      this.violationsDateFilter = 'total';
      this.violationsDateFrom = '';
      this.violationsDateTo = '';
      this.violationsSortBy = 'most-violent';
      this.violationsViewMode = 'table';
      this.violationsTrendDays = 7;
      this.activeInsightsTab = 'summary';
      this._isSubmittingViolation = false;
      this.violationsPage = 1;
      this.violationsPageSize = 10;

      this.masterSearchTerm = '';
      this.masterClassFilter = 'all';
      this.masterSortBy = 'violations-desc';
      this.recordsPage = 1;
      this.recordsPageSize = 10;
      this.currentProfileStudentId = null;

      // Draft preservation when adding a student inline
      this.addViolationDraft = null;
      this.currentView = 'dashboard';

      this.init();
    }

    init() {
      this.initTheme();
      this.initStyleMode();
      this.initTextSize();
      this.initAuthUI();
      this.initEventListeners();
      this.initRouting();
      this.startLiveClock();
      this.renderAll();

      window.authManager.subscribe(() => {
        this.initAuthUI();
        this.renderAll();
      });
    }

    startLiveClock() {
      const updateClock = () => {
        const now = new Date();
        const dateEl = document.getElementById('v-live-date');
        const timeEl = document.getElementById('v-live-time');
        if (dateEl) {
          dateEl.textContent = now.toLocaleDateString('en-US', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            year: 'numeric'
          });
        }
        if (timeEl) {
          timeEl.textContent = now.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
          });
        }
      };
      updateClock();
      clearInterval(this._clockTimer);
      this._clockTimer = setInterval(updateClock, 15000);
    }

    initRouting() {
      const applyHash = () => {
        const hash = (window.location.hash || '').replace('#', '').toLowerCase();
        if (hash === 'violations') {
          this.renderAllViolationsTable();
          this.showView('violations', false);
        } else if (hash === 'issues') {
          this.renderIssuesHub();
          this.showView('issues', false);
        } else if (hash === 'records') {
          this.renderMasterTable();
          this.showView('records', false);
        } else {
          this.showView('dashboard', false);
        }
      };

      window.addEventListener('popstate', applyHash);
      window.addEventListener('hashchange', applyHash);
      if (window.location.hash && window.location.hash !== '#dashboard') {
        applyHash();
      }
    }

    showDashboardView() {
      this.showView('dashboard', true);
    }

    showView(viewName, pushHistory = true) {
      const viewMap = {
        dashboard: 'dashboard-view',
        violations: 'violations-page-view',
        issues: 'issues-page-view',
        records: 'records-page-view'
      };
      const targetId = viewMap[viewName] || 'dashboard-view';
      this.currentView = viewMap[viewName] ? viewName : 'dashboard';

      // Close any open overlays when switching primary pages
      document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
      document.body.classList.remove('modal-open');

      Object.values(viewMap).forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('active', id === targetId);
      });

      const navMap = {
        dashboard: 'nav-home',
        violations: 'nav-home',
        issues: 'nav-issues',
        records: 'nav-records'
      };
      if (navMap[this.currentView]) {
        this.setActiveNav(navMap[this.currentView]);
      }

      // Sync persistent left sidebar active item from route
      document.querySelectorAll('#v-sidebar .v-nav-item[data-route]').forEach(item => {
        const isMatch = item.getAttribute('data-route') === this.currentView;
        item.classList.toggle('active', isMatch);
        if (isMatch) item.setAttribute('aria-current', 'page');
        else item.removeAttribute('aria-current');
      });
      this.toggleViolationSidebar(false);
      this.closeHeaderMenus();

      if (pushHistory && window.history && window.history.pushState) {
        const targetHash = this.currentView === 'dashboard' ? '#dashboard' : `#${this.currentView}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState({ view: this.currentView }, '', targetHash);
        }
      }

      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    initStyleMode() {
      const saved = localStorage.getItem('hes_design_style') || 'neo';
      document.documentElement.setAttribute('data-style', saved);
      this.updateStyleButton(saved);
      document.getElementById('style-toggle-btn')?.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-style') || 'neo';
        const next = cur === 'neo' ? 'task-pro' : 'neo';
        document.documentElement.setAttribute('data-style', next);
        localStorage.setItem('hes_design_style', next);
        this.updateStyleButton(next);
        this.renderQuickStats();
        showToast(`Style: ${next === 'neo' ? 'Neo-Modern (Podium Mode)' : 'Task-Pro (Classic Rows)'}`, 'success');
      });
    }

    updateStyleButton(style) {
      const btn = document.getElementById('style-toggle-btn');
      if (!btn) return;
      btn.title = `Switch to ${style === 'neo' ? 'Task-Pro (Classic Rows)' : 'Neo-Modern (Podium Mode)'} Style`;
      btn.classList.toggle('active-neo', style === 'neo');
    }

    initTheme() {
      const settings = store.getSettings();
      const savedTheme = settings.theme || localStorage.getItem('hes_theme') || 'light';
      document.documentElement.setAttribute('data-theme', savedTheme);
      this.updateThemeIcon(savedTheme);
    }

    toggleTheme() {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('hes_theme', next);
      store.updateSettings({ theme: next });
      this.updateThemeIcon(next);
      showToast(`Switched to ${next} mode`, 'success');
    }

    updateThemeIcon(theme) {
      const icon = document.getElementById('theme-toggle-icon');
      if (!icon) return;
      if (theme === 'dark') {
        icon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
      } else {
        icon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;
      }
    }

    initTextSize() {
      const saved = localStorage.getItem('hes_text_size') || 'normal';
      document.documentElement.setAttribute('data-text-size', saved);
      document.getElementById('text-size-btn')?.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-text-size') || 'normal';
        const next = cur === 'large' ? 'normal' : 'large';
        document.documentElement.setAttribute('data-text-size', next);
        localStorage.setItem('hes_text_size', next);
        showToast(`Text size: ${next === 'large' ? 'Larger (+12%)' : 'Standard'}`, 'success');
      });
    }

    initAuthUI() {
      const user = window.authManager.getCurrentUser();
      const chipName = document.getElementById('header-member-name');
      const chipAvatar = document.getElementById('header-member-avatar');
      const chipBadge = document.getElementById('header-member-badge');
      const memberChip = document.getElementById('header-member-chip');

      if (user) {
        if (chipName) chipName.textContent = user.name;
        if (chipAvatar) {
          const initials = user.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
          chipAvatar.textContent = initials || 'ST';
          chipAvatar.className = `member-avatar ${user.role === 'Admin' ? 'admin-avatar' : ''}`;
        }
        if (chipBadge) {
          chipBadge.textContent = user.role;
          chipBadge.className = `role-badge ${user.role === 'Admin' ? 'role-badge-admin' : 'role-badge-member'}`;
        }
        if (memberChip) {
          memberChip.title = `Signed in as ${user.name} (${user.role}) - Click to switch staff member`;
        }
      }

      // Update author tag inside Add Violation modal
      const authorChip = document.getElementById('v-member-author-chip');
      if (authorChip && user) {
        authorChip.textContent = `Logging as: ${user.name} (${user.role})`;
      }

      this.updateViolationsShellChrome();
      this.renderStaffList();
    }

    updateViolationsShellChrome() {
      const user = window.authManager.getCurrentUser();
      if (user) {
        const parts = (user.name || 'Admin').trim().split(/\s+/);
        const initials = (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0].slice(0, 2)).toUpperCase();
        const av = document.getElementById('v-profile-avatar');
        const nm = document.getElementById('v-profile-name');
        const rl = document.getElementById('v-profile-role');
        const fullNm = document.getElementById('v-menu-full-name');
        const desig = document.getElementById('v-menu-designation');
        if (av) av.textContent = initials;
        if (nm) nm.textContent = user.name;
        if (rl) rl.textContent = user.role;
        if (fullNm) fullNm.textContent = user.name;
        if (desig) desig.textContent = user.designation || user.role;
      }

      // Notification badge & dropdown content from real unsolved campus issues + critical alerts
      const issues = store.getIssues();
      const unsolved = issues.filter(i => i.status === 'unsolved');
      const violations = store.getViolations();
      const badge = document.getElementById('v-notif-badge');
      const listEl = document.getElementById('v-notif-list');
      if (badge) {
        badge.textContent = String(unsolved.length);
        badge.style.display = unsolved.length > 0 ? 'inline-flex' : 'none';
      }
      if (listEl) {
        if (unsolved.length === 0) {
          listEl.innerHTML = `<div style="padding:14px 10px;text-align:center;font-size:0.78rem;color:var(--v-text-muted);">No open campus issues right now.</div>`;
        } else {
          listEl.innerHTML = unsolved.slice(0, 6).map(iss => `
            <button type="button" class="v-notif-item" onclick="window.appController.closeHeaderMenus(); window.appController.openIssueDetail('${iss.id}')">
              <strong>${escapeHtml(iss.title)}</strong>
              <span>${escapeHtml(iss.priority || 'Medium')} Priority · ${escapeHtml(iss.category || 'Campus Issue')}</span>
            </button>
          `).join('');
        }
      }

      // Sidebar live counts & status pill
      const vNavCount = document.getElementById('v-nav-violations-count');
      const iNavCount = document.getElementById('v-nav-issues-count');
      const statusSub = document.getElementById('v-sync-status-sub');
      if (vNavCount) vNavCount.textContent = String(violations.length);
      if (iNavCount) {
        iNavCount.textContent = String(unsolved.length);
        iNavCount.style.display = unsolved.length > 0 ? 'inline-flex' : 'none';
      }
      if (statusSub) {
        const mode = typeof window.isFirebaseConfigured === 'function' && window.isFirebaseConfigured() ? 'Cloud Sync Active' : 'Local Multi-Tab Sync';
        statusSub.textContent = `${violations.length} records · ${mode}`;
      }
    }

    toggleViolationSidebar(forceState) {
      const shell = document.querySelector('#violations-page-view .v-shell');
      if (!shell) return;
      if (typeof forceState === 'boolean') shell.classList.toggle('sidebar-open', forceState);
      else shell.classList.toggle('sidebar-open');
    }

    closeHeaderMenus() {
      ['v-header-notif-wrap', 'v-header-profile-wrap'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.remove('open');
      });
      document.getElementById('v-notif-btn')?.setAttribute('aria-expanded', 'false');
      document.getElementById('v-profile-dropdown-btn')?.setAttribute('aria-expanded', 'false');
      this.closeExportMenu();
    }

    closeExportMenu() {
      document.getElementById('v-export-dropdown-wrap')?.classList.remove('open');
      document.getElementById('v-export-btn')?.setAttribute('aria-expanded', 'false');
    }

    handleSidebarLogout() {
      if (window.authManager) {
        window.authManager.logout();
        this.initAuthUI();
        this.renderAll();
        showToast(`Session reset to ${window.authManager.getCurrentUser()?.name || 'default administrator'}`, 'info');
        openModal('staff-modal');
      }
    }

    initEventListeners() {
      // 1. Theme and Text size toggles
      document.getElementById('theme-toggle-btn')?.addEventListener('click', () => this.toggleTheme());
      document.getElementById('header-member-chip')?.addEventListener('click', () => openModal('staff-modal'));
      document.getElementById('settings-btn')?.addEventListener('click', () => openModal('settings-modal'));

      // 2. Center Action Cards with Smart Click Routing
      // Violation Record Card: tapping "+ Add Violation" opens form, tapping box opens full records log
      const cardViolation = document.getElementById('card-add-violation');
      if (cardViolation) {
        cardViolation.onclick = (e) => {
          if (e.target.closest('#btn-hero-add-violation') || e.target.closest('.hero-trigger-btn')) return;
          this.openAllViolationsModal();
        };
      }
      const btnHeroAdd = document.getElementById('btn-hero-add-violation');
      if (btnHeroAdd) {
        btnHeroAdd.onclick = (e) => {
          e.stopPropagation();
          this.openAddViolationModal();
        };
      }

      // Issues Card: tapping "+ Add Issue" opens form, tapping box opens issues hub
      const cardIssues = document.getElementById('card-issues');
      if (cardIssues) {
        cardIssues.onclick = (e) => {
          if (e.target.closest('#btn-card-add-issue') || e.target.closest('.hero-trigger-btn') || e.target.closest('.issue-filter-pill')) return;
          this.openIssuesHubModal();
        };
      }
      const btnCardIssue = document.getElementById('btn-card-add-issue');
      if (btnCardIssue) {
        btnCardIssue.onclick = (e) => {
          e.stopPropagation();
          this.openAddIssueModal();
        };
      }

      // Master Records Card: tapping opens master sheet
      const cardRecords = document.getElementById('card-records');
      if (cardRecords) {
        cardRecords.onclick = () => this.openRecordsModal();
      }
      const btnCardRecords = document.getElementById('btn-card-records');
      if (btnCardRecords) {
        btnCardRecords.onclick = (e) => {
          e.stopPropagation();
          this.openRecordsModal();
        };
      }

      // Violations Log Modal Listeners
      const vSearch = document.getElementById('violations-search-input');
      const vSuggestBox = document.getElementById('violations-search-suggestions');
      const vSearchClear = document.getElementById('v-search-clear-btn');
      if (vSearch) {
        vSearch.addEventListener('input', (e) => {
          if (vSearchClear) vSearchClear.style.display = e.target.value ? 'inline-flex' : 'none';
          this.renderViolationsSearchSuggestions(e.target.value);
        });
        vSearch.addEventListener('input', debounce((e) => {
          this.violationsSearchTerm = e.target.value.toLowerCase().trim();
          this.violationsPage = 1;
          this.renderAllViolationsTable();
        }, 200));
        vSearch.addEventListener('focus', (e) => {
          if (e.target.value.trim()) this.renderViolationsSearchSuggestions(e.target.value);
        });
        vSearch.addEventListener('keydown', (e) => {
          if (e.key === 'Escape' && vSuggestBox) vSuggestBox.classList.remove('active');
        });
        document.addEventListener('click', (e) => {
          if (vSuggestBox && !vSearch.contains(e.target) && !vSuggestBox.contains(e.target)) {
            vSuggestBox.classList.remove('active');
          }
        });
      }
      if (vSearchClear && vSearch) {
        vSearchClear.addEventListener('click', () => {
          vSearch.value = '';
          vSearchClear.style.display = 'none';
          if (vSuggestBox) vSuggestBox.classList.remove('active');
          this.violationsSearchTerm = '';
          this.violationsPage = 1;
          this.renderAllViolationsTable();
          vSearch.focus();
        });
      }

      document.getElementById('v-toggle-filters-btn')?.addEventListener('click', (e) => {
        const toolbar = document.getElementById('v-filter-toolbar');
        if (!toolbar) return;
        const willHide = !toolbar.classList.contains('collapsed');
        toolbar.classList.toggle('collapsed', willHide);
        e.currentTarget.setAttribute('aria-pressed', String(!willHide));
      });

      document.getElementById('v-notif-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        const wrap = document.getElementById('v-header-notif-wrap');
        if (!wrap) return;
        const willOpen = !wrap.classList.contains('open');
        this.closeHeaderMenus();
        if (willOpen) {
          wrap.classList.add('open');
          e.currentTarget.setAttribute('aria-expanded', 'true');
        }
      });

      document.getElementById('v-profile-dropdown-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        const wrap = document.getElementById('v-header-profile-wrap');
        if (!wrap) return;
        const willOpen = !wrap.classList.contains('open');
        this.closeHeaderMenus();
        if (willOpen) {
          wrap.classList.add('open');
          e.currentTarget.setAttribute('aria-expanded', 'true');
        }
      });

      document.getElementById('v-export-btn')?.addEventListener('click', (e) => {
        e.stopPropagation();
        const wrap = document.getElementById('v-export-dropdown-wrap');
        if (!wrap) return;
        const willOpen = !wrap.classList.contains('open');
        this.closeHeaderMenus();
        if (willOpen) {
          wrap.classList.add('open');
          e.currentTarget.setAttribute('aria-expanded', 'true');
        }
      });

      document.addEventListener('click', (e) => {
        if (!e.target.closest('.v-header-dropdown-wrap') && !e.target.closest('.v-export-wrap')) {
          this.closeHeaderMenus();
        }
      });

      document.getElementById('violations-page-size')?.addEventListener('change', (e) => {
        this.violationsPageSize = parseInt(e.target.value, 10) || 10;
        this.violationsPage = 1;
        this.renderAllViolationsTable();
      });

      document.getElementById('v-trend-range-select')?.addEventListener('change', (e) => {
        this.violationsTrendDays = parseInt(e.target.value, 10) || 7;
        this.renderAllViolationsTable();
      });

      document.getElementById('v-class-mode-btn')?.addEventListener('click', () => {
        this.violationsViewMode = this.violationsViewMode === 'boxes' ? 'table' : 'boxes';
        this.renderAllViolationsTable();
      });

      document.getElementById('violations-class-filter')?.addEventListener('change', (e) => {
        this.violationsClassFilter = e.target.value;
        if (this.violationsClassFilter === 'all') this.violationsViewMode = 'table';
        this.violationsPage = 1;
        this.renderAllViolationsTable();
      });

      document.getElementById('violations-sort-by')?.addEventListener('change', (e) => {
        this.violationsSortBy = e.target.value;
        this.violationsPage = 1;
        this.renderAllViolationsTable();
      });

      document.getElementById('violations-rank-filter')?.addEventListener('change', (e) => {
        this.violationsRankFilter = e.target.value;
        this.violationsPage = 1;
        this.renderAllViolationsTable();
      });

      document.getElementById('violations-date-filter')?.addEventListener('change', (e) => {
        this.violationsDateFilter = e.target.value;
        this.violationsPage = 1;
        const customBox = document.getElementById('violations-custom-dates');
        if (customBox) customBox.classList.toggle('active', e.target.value === 'custom');
        this.renderAllViolationsTable();
      });

      document.getElementById('violations-date-from')?.addEventListener('change', (e) => {
        this.violationsDateFrom = e.target.value;
        this.renderAllViolationsTable();
      });

      document.getElementById('violations-date-to')?.addEventListener('change', (e) => {
        this.violationsDateTo = e.target.value;
        this.renderAllViolationsTable();
      });

      document.getElementById('report-scope-select')?.addEventListener('change', (e) => {
        const scope = e.target.value;
        const clsGrp = document.getElementById('report-class-group');
        const stdGrp = document.getElementById('report-student-group');
        if (clsGrp) clsGrp.style.display = scope === 'class' ? 'block' : 'none';
        if (stdGrp) stdGrp.style.display = scope === 'student' ? 'block' : 'none';
      });

      document.getElementById('report-date-range')?.addEventListener('change', (e) => {
        const customBox = document.getElementById('report-custom-dates');
        if (customBox) customBox.classList.toggle('active', e.target.value === 'custom');
      });

      document.getElementById('export-violations-csv-btn')?.addEventListener('click', () => {
        this.exportViolationsToCSV();
      });

      // Filter chips in violations modal
      document.querySelectorAll('.violations-summary-chips .violation-filter-chip').forEach(chip => {
        chip.addEventListener('click', () => {
          document.querySelectorAll('.violations-summary-chips .violation-filter-chip').forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          this.violationsSeverityFilter = chip.getAttribute('data-severity') || 'all';
          this.violationsPage = 1;
          this.renderAllViolationsTable();
        });
      });

      this.initCustomDropdowns();
      this.initInvolvedStudentPicker();
      this.initPrimaryStudentSuggestions();

      // 3. Mobile Bottom Navigation
      document.getElementById('nav-home')?.addEventListener('click', () => {
        this.showDashboardView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      document.getElementById('nav-violation')?.addEventListener('click', () => {
        this.setActiveNav('nav-violation');
        this.openAddViolationModal();
      });
      document.getElementById('nav-issues')?.addEventListener('click', () => {
        this.setActiveNav('nav-issues');
        this.openIssuesHubModal();
      });
      document.getElementById('nav-records')?.addEventListener('click', () => {
        this.setActiveNav('nav-records');
        this.openRecordsModal();
      });
      document.getElementById('nav-staff')?.addEventListener('click', () => {
        this.setActiveNav('nav-staff');
        openModal('staff-modal');
      });

      // Mobile FAB
      document.getElementById('mobile-fab-add-issue')?.addEventListener('click', () => this.openAddIssueModal());

      // 5. 5-Severity Button Selector for Add Violation
      document.querySelectorAll('.severity-selector .sev-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const target = e.currentTarget;
          const sev = target.getAttribute('data-sev');
          this.selectSeverity(sev);
        });
      });

      // 6. Add Violation Student Name Input, Class Select & Auto-Fill Listeners
      const vStudentName = document.getElementById('v-student-name');
      vStudentName?.addEventListener('input', (e) => {
        this.handleStudentNameInput(e.target.value);
      });
      vStudentName?.addEventListener('change', (e) => {
        this.handleStudentNameInput(e.target.value);
      });

      // 6. Interactive Class Combobox (Direct typing in bar + Square dropdown button at end)
      const vClassInput = document.getElementById('v-class-select');
      const vClassTrigger = document.getElementById('v-class-dropdown-trigger');
      const vClassMenu = document.getElementById('v-class-dropdown-menu');

      const openClassDropdown = () => {
        if (!vClassMenu) return;
        vClassMenu.querySelectorAll('.vf-combobox-item').forEach(it => it.style.display = 'flex');
        vClassMenu.classList.add('open');
        vClassTrigger?.classList.add('open');
      };

      const closeClassDropdown = () => {
        if (!vClassMenu) return;
        vClassMenu.classList.remove('open');
        vClassTrigger?.classList.remove('open');
      };

      const toggleClassDropdown = (e) => {
        e?.stopPropagation();
        if (vClassMenu?.classList.contains('open')) {
          closeClassDropdown();
        } else {
          openClassDropdown();
        }
      };

      vClassTrigger?.addEventListener('click', toggleClassDropdown);

      // Typing directly in the rectangular bar allows any manual class
      vClassInput?.addEventListener('input', (e) => {
        const query = (e.target.value || '').trim().toLowerCase();
        if (vClassMenu && vClassMenu.classList.contains('open')) {
          const items = vClassMenu.querySelectorAll('.vf-combobox-item');
          items.forEach(item => {
            const val = (item.getAttribute('data-value') || '').toLowerCase();
            const text = item.textContent.toLowerCase();
            if (!query || val.includes(query) || text.includes(query)) {
              item.style.display = 'flex';
            } else {
              item.style.display = 'none';
            }
          });
        }
        this.handleClassSelectChange(e.target.value);
      });

      // Selecting an item from the dropdown
      vClassMenu?.querySelectorAll('.vf-combobox-item').forEach(item => {
        item.addEventListener('click', (e) => {
          e.stopPropagation();
          const val = item.getAttribute('data-value');
          if (vClassInput) {
            vClassInput.value = val;
            vClassInput.focus();
          }
          closeClassDropdown();
          this.handleClassSelectChange(val);
        });
      });

      // Close dropdown when clicking outside
      document.addEventListener('click', (e) => {
        if (!e.target.closest('#v-class-combobox-wrap')) {
          closeClassDropdown();
        }
      });

      const vStudentSelect = document.getElementById('v-student-select');
      vStudentSelect?.addEventListener('change', (e) => {
        const studentId = e.target.value;
        const student = store.getStudent(studentId);
        if (student) {
          if (vStudentName) vStudentName.value = student.name;
          const fatherInput = document.getElementById('v-father-name');
          if (fatherInput) fatherInput.value = student.fatherName || '';
          const phoneInput = document.getElementById('v-parent-phone');
          if (phoneInput) phoneInput.value = student.guardianPhone || '';
          this.setClassValue(student.classSection || '');
          const stdId = document.getElementById('v-student-id');
          if (stdId) stdId.value = student.id;
          this.updateAutoDateTime();
        }
      });

      document.getElementById('v-inline-add-student')?.addEventListener('click', () => {
        // Save current draft before opening student creation modal
        this.addViolationDraft = {
          studentName: document.getElementById('v-student-name')?.value || '',
          fatherName: document.getElementById('v-father-name')?.value || '',
          parentPhone: document.getElementById('v-parent-phone')?.value || '',
          studentId: document.getElementById('v-student-id')?.value || '',
          classSection: document.getElementById('v-class-select')?.value || '',
          severity: this.selectedSeverity || 'Medium',
          details: document.getElementById('violation-details-input')?.value || ''
        };
        openModal('add-student-modal');
      });

      // Quick Tag buttons for Add Violation
      document.querySelectorAll('.quick-tags .tag-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const tag = e.currentTarget.getAttribute('data-tag');
          const txt = document.getElementById('violation-details-input');
          if (txt) {
            if (txt.value && !txt.value.endsWith(' ')) txt.value += ' ';
            txt.value += `[${tag}] `;
            txt.focus();
          }
        });
      });

      // 7. Forms Submit Handlers
      document.getElementById('add-violation-form')?.addEventListener('submit', (e) => this.handleAddViolationSubmit(e));
      document.getElementById('add-issue-form')?.addEventListener('submit', (e) => this.handleAddIssueSubmit(e));
      document.getElementById('add-effort-form')?.addEventListener('submit', (e) => this.handleAddEffortSubmit(e));
      document.getElementById('add-student-form')?.addEventListener('submit', (e) => this.handleAddStudentSubmit(e));
      document.getElementById('edit-student-form')?.addEventListener('submit', (e) => this.handleEditStudentSubmit(e));
      (document.getElementById('new-member-form') || document.getElementById('staff-register-form'))?.addEventListener('submit', (e) => this.handleRegisterMemberSubmit(e));

      // 8. Issues Hub Filter & Sort
      document.querySelectorAll('.issue-filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          document.querySelectorAll('.issue-filter-btn').forEach(b => b.classList.remove('active'));
          const target = e.currentTarget;
          target.classList.add('active');
          this.issueStatusFilter = target.getAttribute('data-status');
          this.renderIssuesHub();
        });
      });

      const issueSearchInput = document.getElementById('issue-search-input');
      issueSearchInput?.addEventListener('input', debounce((e) => {
        this.issueSearchTerm = e.target.value.trim().toLowerCase();
        this.renderIssuesHub();
      }, 300));

      document.getElementById('issue-priority-filter')?.addEventListener('change', (e) => {
        this.issuePriorityFilter = e.target.value;
        this.renderIssuesHub();
      });

      (document.getElementById('issue-sort-by') || document.getElementById('issue-sort-select'))?.addEventListener('change', (e) => {
        this.issueSortBy = e.target.value;
        this.renderIssuesHub();
      });

      document.getElementById('open-add-issue-btn')?.addEventListener('click', () => this.openAddIssueModal());

      // 9. Master Records Filter & Pagination
      (document.getElementById('records-search-input') || document.getElementById('records-table-search'))?.addEventListener('input', debounce((e) => {
        this.masterSearchTerm = e.target.value.trim().toLowerCase();
        this.recordsPage = 1;
        this.renderMasterTable();
      }, 300));

      document.getElementById('records-class-filter')?.addEventListener('change', (e) => {
        this.masterClassFilter = e.target.value;
        this.recordsPage = 1;
        this.renderMasterTable();
      });

      (document.getElementById('records-sort-by') || document.getElementById('records-sort-select'))?.addEventListener('change', (e) => {
        this.masterSortBy = e.target.value;
        this.recordsPage = 1;
        this.renderMasterTable();
      });

      // Student Profile Action Buttons
      document.getElementById('profile-add-violation-btn')?.addEventListener('click', () => {
        const id = this.currentProfileStudentId;
        closeModal('student-profile-modal');
        this.openAddViolationModal(id);
      });

      document.getElementById('profile-edit-std-btn')?.addEventListener('click', () => {
        const id = this.currentProfileStudentId;
        const student = store.getStudent(id);
        if (student) {
          document.getElementById('edit-std-id').value = student.id;
          document.getElementById('edit-std-name').value = student.name;
          document.getElementById('edit-std-class').value = student.classSection;
          document.getElementById('edit-std-roll').value = student.rollNo || '';
          document.getElementById('edit-std-phone').value = student.guardianPhone || '';
          document.getElementById('edit-std-notes').value = student.notes || '';
          openModal('edit-student-modal');
        }
      });

      document.getElementById('profile-delete-std-btn')?.addEventListener('click', () => {
        const id = this.currentProfileStudentId;
        const student = store.getStudent(id);
        if (!student) return;
        showConfirmModal('Delete Student Record', `Are you sure you want to permanently remove ${student.name}? All associated infractions will also be erased.`, 'Delete', () => {
          store.deleteStudent(id);
          closeModal('student-profile-modal');
          showToast(`Student record for ${student.name} deleted`, 'success');
          this.renderAll();
        });
      });

      document.getElementById('print-profile-btn')?.addEventListener('click', () => window.print());

      // 10. Data Import / Export Handlers
      document.getElementById('export-records-csv-btn')?.addEventListener('click', () => this.exportMasterToCSV());
      document.getElementById('export-violations-csv-btn')?.addEventListener('click', () => this.exportViolationsToCSV());
      document.getElementById('export-issues-csv-btn')?.addEventListener('click', () => this.exportIssuesToCSV());
      document.getElementById('backup-json-btn')?.addEventListener('click', () => this.downloadJSONBackup());
      document.getElementById('restore-json-input')?.addEventListener('change', (e) => this.handleJSONRestore(e));
      document.getElementById('import-students-csv-input')?.addEventListener('change', (e) => this.handleCSVImport(e));

      // Reset Demo Data Button
      document.getElementById('reset-demo-data-btn')?.addEventListener('click', () => {
        showConfirmModal(
          'Reset to Demo Data',
          'Are you sure you want to reset all records to the original Hadi Education System sample data? Any unsaved custom entries will be replaced.',
          'Reset Data',
          () => {
            store.resetToDemoData();
            showToast('All records reset to initial sample data', 'success');
            closeModal('settings-modal');
            this.renderAll();
          }
        );
      });

      // Keyboard & Backdrop dismissal
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          const activeModal = document.querySelector('.modal-overlay.active');
          if (activeModal) closeModal(activeModal.id);
        }
      });

      window.addEventListener('click', (e) => {
        if (e.target.classList && e.target.classList.contains('modal-overlay')) {
          closeModal(e.target.id);
        }
      });
    }

    setActiveNav(navId) {
      document.querySelectorAll('.bottom-nav-item').forEach(btn => btn.classList.remove('active'));
      document.getElementById(navId)?.classList.add('active');
    }

    selectSeverity(severity) {
      this.selectedSeverity = severity;
      document.querySelectorAll('.severity-selector .sev-btn').forEach(btn => {
        const isMatch = btn.getAttribute('data-sev') === severity;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-checked', isMatch ? 'true' : 'false');
      });
      this.updateViolationLevelBox(severity);
    }

    updateViolationLevelBox(severity) {
      const box = document.getElementById('v-level-preview-box');
      if (!box) return;

      const levelsConfig = {
        Low: {
          class: 'card-level-low',
          title: 'Low Infraction',
          points: '+5 Discipline Demerit Points',
          tier: 'Tier 1 · Minor Incident',
          desc: 'Minor non-compliance, single tardiness, or minor classroom distraction. Official verbal reprimand & internal advisory recorded.',
          action: 'Verbal counseling & internal advisory note logged.'
        },
        Medium: {
          class: 'card-level-medium',
          title: 'Medium Infraction',
          points: '+12 Discipline Demerit Points',
          tier: 'Tier 2 · Standard Incident',
          desc: 'Moderate disruption, repeated incomplete homework, or uniform dress code non-compliance. Disciplinary note logged to student dossier.',
          action: 'Parent SMS notification & Disciplinary warning logged.'
        },
        High: {
          class: 'card-level-high',
          title: 'High Infraction',
          points: '+25 Discipline Demerit Points',
          tier: 'Tier 3 · Serious Incident',
          desc: 'Direct staff disrespect, mobile phone misuse during lecture, truancy, or persistent defiant behavior requiring official detention record.',
          action: 'Parent summit requested & official detention record.'
        },
        Extreme: {
          class: 'card-level-extreme',
          title: 'Extreme Infraction',
          points: '+45 Discipline Demerit Points',
          tier: 'Tier 4 · Critical Incident',
          desc: 'Fighting, bullying, property damage, vandalism, or severe aggressive confrontation on school premises.',
          action: 'Immediate suspension hearing & mandatory parent conference.'
        },
        Ultra: {
          class: 'card-level-ultra',
          title: 'Ultra Infraction · MAXIMUM SEVERITY',
          points: '+75 Discipline Demerit Points',
          tier: 'Tier 5 · Maximum Penalty',
          desc: 'Critical integrity violation, weapons, illicit substances, or severe institutional sabotage. Maximum disciplinary escalation.',
          action: 'Immediate referral to Disciplinary Board for expulsion/dismissal.'
        }
      };

      const cfg = levelsConfig[severity] || levelsConfig.Medium;

      box.classList.remove('card-level-low', 'card-level-medium', 'card-level-high', 'card-level-extreme', 'card-level-ultra');
      box.classList.add(cfg.class);

      const titleEl = document.getElementById('v-level-title');
      const pointsEl = document.getElementById('v-level-points');
      const tierEl = document.getElementById('v-level-tier');
      const descEl = document.getElementById('v-level-desc');
      const actionEl = document.getElementById('v-level-action');

      if (titleEl) titleEl.textContent = cfg.title;
      if (pointsEl) pointsEl.textContent = cfg.points;
      if (tierEl) tierEl.textContent = cfg.tier;
      if (descEl) descEl.textContent = cfg.desc;
      if (actionEl) actionEl.textContent = cfg.action;
    }

    renderAll() {
      this.renderQuickStats();
      this.populateStudentSelectDropdowns();
      this.renderIssuesHub();
      this.renderMasterTable();
      this.renderAllViolationsTable();
      this.updateViolationsShellChrome();
      if (this.currentViewingIssueId) {
        this.renderIssueDetail(this.currentViewingIssueId);
      }
      if (this.currentProfileStudentId) {
        this.renderStudentProfile(this.currentProfileStudentId);
      }
    }

    // --- Overview Metrics & Top 5 Leaderboard ---
    renderQuickStats() {
      const stats = store.getQuickStats();

      const totalStudentsEl = document.getElementById('stat-total-students');
      const totalViolationsEl = document.getElementById('stat-total-violations');
      const weekViolationsEl = document.getElementById('stat-week-violations');
      const unsolvedIssuesEl = document.getElementById('stat-unsolved-issues');
      const issuesCardBadge = document.getElementById('issues-card-live-badge');
      const unsolvedCountEl = document.getElementById('issues-card-unsolved-count');
      const solvedCountEl = document.getElementById('issues-card-solved-count');

      if (totalStudentsEl) totalStudentsEl.textContent = stats.totalStudents;
      if (totalViolationsEl) totalViolationsEl.textContent = stats.totalViolations;
      if (weekViolationsEl) weekViolationsEl.textContent = stats.violationsThisWeek;
      if (unsolvedIssuesEl) unsolvedIssuesEl.textContent = stats.unsolvedCount;

      if (issuesCardBadge) {
        issuesCardBadge.textContent = `${stats.unsolvedCount} Unsolved · ${stats.solvedCount} Solved`;
      }
      if (unsolvedCountEl) unsolvedCountEl.textContent = stats.unsolvedCount;
      if (solvedCountEl) solvedCountEl.textContent = stats.solvedCount;

      // Top 5 Students Leaderboard
      const leaderboardList = document.getElementById('top-5-leaderboard-list');
      if (!leaderboardList) return;

      if (stats.top5Students.length === 0) {
        leaderboardList.innerHTML = `<div style="text-align:center; padding: 1.5rem; color: var(--text-muted); font-size: 0.9rem;">No infractions recorded yet. Outstanding institutional discipline!</div>`;
        return;
      }

      // Curated vivid multi-color gradient avatars
      const avatarGradients = [
        'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)', // Gold to Crimson Fire
        'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)', // Electric Indigo to Hot Pink
        'linear-gradient(135deg, #0284C7 0%, #06B6D4 100%)', // Ocean Blue to Cyan
        'linear-gradient(135deg, #10B981 0%, #059669 100%)', // Emerald Mint
        'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)', // Radiant Purple
        'linear-gradient(135deg, #F97316 0%, #EA580C 100%)'  // Orange Flame
      ];

      const isNeo = (document.documentElement.getAttribute('data-style') || 'neo') === 'neo';

      if (isNeo && stats.top5Students.length > 0) {
        const top3 = stats.top5Students.slice(0, 3);
        const runnersUp = stats.top5Students.slice(3);

        const podiumHtml = `
          <div class="podium-deck">
            ${top3.map((item, idx) => {
              const rank = idx + 1;
              const m = item.metrics;
              const clampedScore = Math.max(0, Math.min(100, m.scorePercentage));
              const scaleFactor = (clampedScore / 100).toFixed(3);
              const gradColor = getGradientBarColor(m.status, m.barColor);
              const nameParts = (item.student.name || '').trim().split(/\s+/);
              const initials = (nameParts.length > 1 ? nameParts[0][0] + nameParts[nameParts.length - 1][0] : (nameParts[0] ? nameParts[0].slice(0, 2) : 'ST')).toUpperCase();
              const avatarGrad = avatarGradients[idx % avatarGradients.length];

              let rankSign = rank === 1 ? '👑 1st · Critical' : (rank === 2 ? '🥈 2nd · Elevated' : '🥉 3rd · Watch');

              return `
                <div class="podium-card podium-rank-${rank}" onclick="window.appController.openStudentProfile('${item.student.id}')" role="button" tabindex="0" aria-label="Student record for ${escapeHtml(item.student.name)}">
                  <div class="podium-badge-wrap">
                    <span class="podium-rank-tag">${rankSign}</span>
                    <span class="podium-viol-pill">${m.totalViolations} Violation${m.totalViolations > 1 ? 's' : ''}</span>
                  </div>
                  <div class="podium-avatar-wrap">
                    <div class="podium-avatar" style="background: ${avatarGrad};">${initials}</div>
                    <span class="podium-crown-icon">${rank === 1 ? '👑' : (rank === 2 ? '🥈' : '🥉')}</span>
                  </div>
                  <div class="podium-student-name">${escapeHtml(item.student.name)}</div>
                  <div class="podium-student-meta">${escapeHtml(item.student.classSection)} · Roll ${escapeHtml(item.student.rollNo || 'N/A')}</div>
                  <div class="podium-meter-wrap">
                    <div class="podium-meter-label">
                      <span class="meter-status-pill ${m.statusClass}">${m.status}</span>
                      <span class="meter-percent-num">${clampedScore}%</span>
                    </div>
                    <div class="meter-track">
                      <div class="meter-fill" style="transform: scaleX(${scaleFactor}); background: ${gradColor};"></div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `;

        const runnersUpHtml = runnersUp.length > 0 ? `
          <div class="podium-runners-up-title">
            <span>Additional Watchlist Students (Ranks 4-5)</span>
          </div>
          <div class="leaderboard-runners-list">
            ${runnersUp.map((item, rIdx) => {
              const rank = rIdx + 4;
              const m = item.metrics;
              const clampedScore = Math.max(0, Math.min(100, m.scorePercentage));
              const scaleFactor = (clampedScore / 100).toFixed(3);
              const gradColor = getGradientBarColor(m.status, m.barColor);
              const nameParts = (item.student.name || '').trim().split(/\s+/);
              const initials = (nameParts.length > 1 ? nameParts[0][0] + nameParts[nameParts.length - 1][0] : (nameParts[0] ? nameParts[0].slice(0, 2) : 'ST')).toUpperCase();
              const avatarGrad = avatarGradients[rank % avatarGradients.length];

              return `
                <div class="leader-item runner-up-item" onclick="window.appController.openStudentProfile('${item.student.id}')" role="button" tabindex="0" aria-label="Student record for ${escapeHtml(item.student.name)}">
                  <div class="leader-row-top">
                    <div class="leader-identity">
                      <div class="leader-rank rank-${rank}">#${rank}</div>
                      <div class="leader-avatar" style="background: ${avatarGrad};">${initials}</div>
                      <div class="leader-student-info">
                        <span class="student-name">${escapeHtml(item.student.name)}</span>
                        <span class="student-meta">${escapeHtml(item.student.classSection)} · Roll ${escapeHtml(item.student.rollNo || 'N/A')}</span>
                      </div>
                    </div>
                    <div class="leader-badges">
                      <span class="priority-sign-tag tag-monitored">👁️ Monitored</span>
                      <span class="violation-count-pill">${m.totalViolations} Violation${m.totalViolations > 1 ? 's' : ''}</span>
                    </div>
                  </div>
                  <div class="leader-row-meter">
                    <div class="leader-meter-label">
                      <span class="meter-status-pill ${m.statusClass}">${m.status}</span>
                      <span class="meter-percent-num">${clampedScore}%</span>
                    </div>
                    <div class="meter-track">
                      <div class="meter-fill" style="transform: scaleX(${scaleFactor}); background: ${gradColor};"></div>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        ` : '';

        leaderboardList.innerHTML = podiumHtml + runnersUpHtml;
        return;
      }

      leaderboardList.innerHTML = stats.top5Students.map((item, idx) => {
        const rank = idx + 1;
        const m = item.metrics;
        const clampedScore = Math.max(0, Math.min(100, m.scorePercentage));
        const scaleFactor = (clampedScore / 100).toFixed(3);
        const lastSevBadge = m.lastSeverity ? `<span class="badge-last-sev sev-${m.lastSeverity.toLowerCase()}-badge">Last: ${m.lastSeverity}</span>` : '';
        const nameParts = (item.student.name || '').trim().split(/\s+/);
        const initials = (nameParts.length > 1 ? nameParts[0][0] + nameParts[nameParts.length - 1][0] : (nameParts[0] ? nameParts[0].slice(0, 2) : 'ST')).toUpperCase();

        // Professional Risk Signs & Badges
        let rankBadgeContent = `#${rank}`;
        let prioritySignTag = '';
        if (rank === 1) {
          rankBadgeContent = `👑 1`;
          prioritySignTag = `<span class="priority-sign-tag tag-critical">🚨 Critical Risk</span>`;
        } else if (rank === 2) {
          rankBadgeContent = `🥈 2`;
          prioritySignTag = `<span class="priority-sign-tag tag-high">⚡ Elevated</span>`;
        } else if (rank === 3) {
          rankBadgeContent = `🥉 3`;
          prioritySignTag = `<span class="priority-sign-tag tag-moderate">📌 High Watch</span>`;
        } else {
          prioritySignTag = `<span class="priority-sign-tag tag-monitored">👁️ Monitored</span>`;
        }
        
        // Curated vivid multi-color gradient avatars
        const avatarGradients = [
          'linear-gradient(135deg, #F59E0B 0%, #EF4444 100%)', // Gold to Crimson Fire
          'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)', // Electric Indigo to Hot Pink
          'linear-gradient(135deg, #0284C7 0%, #06B6D4 100%)', // Ocean Blue to Cyan
          'linear-gradient(135deg, #10B981 0%, #059669 100%)', // Emerald Mint
          'linear-gradient(135deg, #8B5CF6 0%, #6366F1 100%)', // Radiant Purple
          'linear-gradient(135deg, #F97316 0%, #EA580C 100%)'  // Orange Flame
        ];
        const avatarGrad = avatarGradients[idx % avatarGradients.length];
        const gradColor = getGradientBarColor(m.status, m.barColor);

        return `
          <div class="leader-item" onclick="window.appController.openStudentProfile('${item.student.id}')" role="button" tabindex="0" aria-label="Student record for ${escapeHtml(item.student.name)}">
            <div class="leader-row-top">
              <div class="leader-identity">
                <div class="leader-rank rank-${rank}">${rankBadgeContent}</div>
                <div class="leader-avatar" style="background: ${avatarGrad};">${initials}</div>
                <div class="leader-student-info">
                  <span class="student-name">${escapeHtml(item.student.name)}</span>
                  <span class="student-meta">${escapeHtml(item.student.classSection)} · Roll ${escapeHtml(item.student.rollNo || 'N/A')}</span>
                </div>
              </div>
              <div class="leader-badges">
                ${prioritySignTag}
                ${lastSevBadge}
                <span class="violation-count-pill">${m.totalViolations} Violation${m.totalViolations > 1 ? 's' : ''}</span>
              </div>
            </div>
            <div class="leader-row-meter">
              <div class="leader-meter-label">
                <span class="meter-status-pill ${m.statusClass}">${m.status}</span>
                <span class="meter-percent-num">${clampedScore}%</span>
              </div>
              <div class="meter-track" title="Cumulative Disciplinary Rating: ${clampedScore}%">
                <div class="meter-fill" style="transform: scaleX(${scaleFactor}); background: ${gradColor};"></div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    populateStudentSelectDropdowns() {
      const students = store.getStudents();
      const sel = document.getElementById('v-student-select');
      const datalist = document.getElementById('students-datalist');

      if (datalist) {
        datalist.innerHTML = students.map(s => 
          `<option value="${escapeHtml(s.name)}">${escapeHtml(s.name)} · Class ${escapeHtml(s.classSection)} · Father: ${escapeHtml(s.fatherName || 'N/A')}</option>`
        ).join('');
      }

      if (sel) {
        const currentVal = sel.value;
        const fragment = document.createDocumentFragment();
        const defaultOpt = document.createElement('option');
        defaultOpt.value = '';
        defaultOpt.textContent = '-- Choose or Search Student --';
        fragment.appendChild(defaultOpt);

        for (let i = 0; i < students.length; i++) {
          const s = students[i];
          const opt = document.createElement('option');
          opt.value = s.id;
          opt.textContent = `${s.name} (${s.classSection} - Father: ${s.fatherName || 'N/A'})`;
          fragment.appendChild(opt);
        }

        sel.innerHTML = '';
        sel.appendChild(fragment);
        if (currentVal) sel.value = currentVal;
      }
    }

    handleStudentNameInput(val) {
      const trimmed = (val || '').trim().toLowerCase();
      if (!trimmed) return;
      const students = store.getStudents();
      // Match exact name first, then startsWith or contains
      const match = students.find(s => s.name.toLowerCase() === trimmed) 
                 || students.find(s => s.name.toLowerCase().startsWith(trimmed))
                 || (trimmed.length >= 3 && students.find(s => s.name.toLowerCase().includes(trimmed)));

      if (match) {
        const fatherInput = document.getElementById('v-father-name');
        const phoneInput = document.getElementById('v-parent-phone');
        const studentIdInput = document.getElementById('v-student-id');
        const vStudentSelect = document.getElementById('v-student-select');

        if (studentIdInput) studentIdInput.value = match.id;
        if (vStudentSelect) vStudentSelect.value = match.id;
        if (fatherInput && match.fatherName) {
          fatherInput.value = match.fatherName;
          this.flashAutoFill(fatherInput, 'vf-father-auto-tag');
        }
        if (phoneInput && match.guardianPhone) {
          phoneInput.value = match.guardianPhone;
          this.flashAutoFill(phoneInput, 'vf-phone-auto-tag');
        }
        if (match.classSection) {
          this.setClassValue(match.classSection);
          this.flashAutoFill(document.getElementById('v-class-select'), 'vf-class-auto-tag');
        }
        this.updateAutoDateTime();
      }
    }

    setClassValue(val) {
      const vClassInput = document.getElementById('v-class-select');
      if (vClassInput) {
        vClassInput.value = val || '';
      }
      const vClassMenu = document.getElementById('v-class-dropdown-menu');
      if (vClassMenu) {
        vClassMenu.classList.remove('open');
        document.getElementById('v-class-dropdown-trigger')?.classList.remove('open');
      }
    }

    getSelectedClass() {
      const vClassInput = document.getElementById('v-class-select');
      return vClassInput ? vClassInput.value.trim() : '';
    }

    handleClassSelectChange(cls) {
      this.updateAutoDateTime();
      const studentNameInput = document.getElementById('v-student-name');
      const sName = studentNameInput ? studentNameInput.value.trim().toLowerCase() : '';
      if (sName) {
        const students = store.getStudents();
        const match = students.find(s => s.name.toLowerCase() === sName && s.classSection === cls)
                   || students.find(s => s.name.toLowerCase() === sName);
        if (match) {
          const fatherInput = document.getElementById('v-father-name');
          const phoneInput = document.getElementById('v-parent-phone');
          const studentIdInput = document.getElementById('v-student-id');
          if (studentIdInput) studentIdInput.value = match.id;
          if (fatherInput && !fatherInput.value && match.fatherName) {
            fatherInput.value = match.fatherName;
            this.flashAutoFill(fatherInput, 'vf-father-auto-tag');
          }
          if (phoneInput && !phoneInput.value && match.guardianPhone) {
            phoneInput.value = match.guardianPhone;
            this.flashAutoFill(phoneInput, 'vf-phone-auto-tag');
          }
        }
      }
    }

    updateAutoDateTime() {
      const dtInput = document.getElementById('v-date-time');
      if (dtInput) {
        const now = new Date();
        const formatted = now.toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'short', 
          day: 'numeric' 
        }) + ' at ' + now.toLocaleTimeString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit', 
          second: '2-digit',
          hour12: true 
        });
        dtInput.value = formatted;
      }
    }

    flashAutoFill(element, tagId) {
      if (!element) return;
      element.classList.add('vf-input-highlight');
      const tag = document.getElementById(tagId);
      if (tag) tag.classList.add('active');
      setTimeout(() => {
        element.classList.remove('vf-input-highlight');
        if (tag) tag.classList.remove('active');
      }, 1500);
    }

    openAddViolationModal(preselectStudentId) {
      this.updateAutoDateTime();
      this.populateStudentSelectDropdowns();
      this.involvedStudentIds = new Set();
      this.renderInvolvedChips();
      const invInput = document.getElementById('vf-involved-search');
      if (invInput) invInput.value = '';
      const invBox = document.getElementById('vf-involved-suggestions');
      if (invBox) invBox.classList.remove('active');

      const studentNameInput = document.getElementById('v-student-name');
      const fatherNameInput = document.getElementById('v-father-name');
      const parentPhoneInput = document.getElementById('v-parent-phone');
      const studentIdInput = document.getElementById('v-student-id');
      const detailsInput = document.getElementById('violation-details-input');

      if (preselectStudentId) {
        const student = store.getStudent(preselectStudentId);
        if (student) {
          if (studentNameInput) studentNameInput.value = student.name;
          if (fatherNameInput) fatherNameInput.value = student.fatherName || '';
          if (parentPhoneInput) parentPhoneInput.value = student.guardianPhone || '';
          this.setClassValue(student.classSection || '');
          if (studentIdInput) studentIdInput.value = student.id;
          const sel = document.getElementById('v-student-select');
          if (sel) sel.value = student.id;
        }
      } else {
        if (studentNameInput) studentNameInput.value = '';
        if (fatherNameInput) fatherNameInput.value = '';
        if (parentPhoneInput) parentPhoneInput.value = '';
        this.setClassValue('');
        if (studentIdInput) studentIdInput.value = '';
        if (detailsInput) detailsInput.value = '';
      }

      this.selectSeverity(this.selectedSeverity || 'Medium');
      this.clearViolationFormErrors();
      openModal('add-violation-modal');
    }

    clearViolationFormErrors() {
      ['vf-error-student', 'vf-error-details'].forEach(id => {
        const el = document.getElementById(id);
        if (el) { el.style.display = 'none'; el.textContent = ''; }
      });
      document.getElementById('v-student-name')?.classList.remove('is-invalid');
      document.getElementById('violation-details-input')?.classList.remove('is-invalid');
    }

    setViolationFormError(inputId, errorId, msg) {
      const inp = document.getElementById(inputId);
      const err = document.getElementById(errorId);
      if (inp) inp.classList.add('is-invalid');
      if (err) { err.textContent = msg; err.style.display = 'block'; }
    }

    handleAddViolationSubmit(e) {
      e.preventDefault();
      if (this._isSubmittingViolation) return;
      this.clearViolationFormErrors();

      const studentNameInput = document.getElementById('v-student-name');
      const fatherNameInput = document.getElementById('v-father-name');
      const parentPhoneInput = document.getElementById('v-parent-phone');
      const detailsInput = document.getElementById('violation-details-input');
      const studentIdInput = document.getElementById('v-student-id');
      const submitBtn = document.getElementById('vf-submit-btn');
      const submitLbl = document.getElementById('vf-submit-label');

      const studentName = studentNameInput ? studentNameInput.value.trim() : '';
      const fatherName = fatherNameInput ? fatherNameInput.value.trim() : '';
      const classSection = this.getSelectedClass();
      const parentPhone = parentPhoneInput ? parentPhoneInput.value.trim() : '';
      const details = detailsInput ? detailsInput.value.trim() : '';

      let hasError = false;
      if (!studentName) {
        this.setViolationFormError('v-student-name', 'vf-error-student', 'Please select or enter the student’s full name.');
        hasError = true;
      }
      if (!details) {
        this.setViolationFormError('violation-details-input', 'vf-error-details', 'Please enter a brief description of the violation.');
        hasError = true;
      }
      if (hasError) {
        if (!studentName && studentNameInput) studentNameInput.focus();
        else if (!details && detailsInput) detailsInput.focus();
        return;
      }

      this._isSubmittingViolation = true;
      if (submitBtn) submitBtn.disabled = true;
      if (submitLbl) submitLbl.textContent = 'Saving Record...';

      try {
        let studentId = studentIdInput ? studentIdInput.value : '';
        let student = studentId ? store.getStudent(studentId) : null;

        // Try to match student by name if studentId wasn't explicitly set
        if (!student) {
          student = store.getStudents().find(s => s.name.toLowerCase() === studentName.toLowerCase());
        }

        if (student) {
          studentId = student.id;
          // Update student info if newly provided
          const updates = {};
          if (fatherName && (!student.fatherName || student.fatherName !== fatherName)) updates.fatherName = fatherName;
          if (parentPhone && (!student.guardianPhone || student.guardianPhone !== parentPhone)) updates.guardianPhone = parentPhone;
          if (classSection && student.classSection !== classSection) updates.classSection = classSection;
          if (Object.keys(updates).length > 0) {
            store.updateStudent(student.id, updates);
          }
        } else {
          // Auto-create new student record in registry!
          student = store.addStudent({
            name: studentName,
            fatherName: fatherName || 'Not Specified',
            classSection: classSection || 'General',
            guardianPhone: parentPhone || 'N/A',
            notes: 'Created via Disciplinary Violation Form'
          });
          studentId = student.id;
        }

        const involvedList = Array.from(this.involvedStudentIds || [])
          .filter(id => id !== studentId)
          .map(id => store.getStudent(id))
          .filter(Boolean);
        const involvedNote = involvedList.length > 0
          ? ` (Involved: ${involvedList.map(s => `${s.name} [${s.classSection || '-'}]`).join(', ')})`
          : '';
        const finalDetails = details + involvedNote;
        const sev = this.selectedSeverity || 'Medium';

        const v = store.addViolation({
          studentId,
          classSection: classSection || (student && student.classSection) || 'General',
          severity: sev,
          details: finalDetails
        });

        // Also log the violation in the record of each co-involved student
        involvedList.forEach(coStudent => {
          store.addViolation({
            studentId: coStudent.id,
            classSection: coStudent.classSection || 'General',
            severity: sev,
            details: `${details} (Co-involved with ${student.name} [${classSection || (student && student.classSection) || '-'}])`
          });
        });

        showToast(involvedList.length > 0 ? `Violation logged for ${v.studentName} + ${involvedList.length} involved student(s)` : `Violation logged for ${v.studentName}`, 'success');
        this.involvedStudentIds = new Set();
        this.renderInvolvedChips();
        document.getElementById('add-violation-form').reset();
        this.addViolationDraft = null;
        closeModal('add-violation-modal');
        this.renderAll();
      } catch (err) {
        showToast(err.message || 'Failed to save violation record', 'error');
      } finally {
        this._isSubmittingViolation = false;
        if (submitBtn) submitBtn.disabled = false;
        if (submitLbl) submitLbl.textContent = 'Save Violation Record';
      }
    }

    // --- Issues Hub Implementation ---
    openIssuesHubModal() {
      this.renderIssuesHub();
      this.showView('issues');
    }

    openIssuesHubWithFilter(filter) {
      this.issueStatusFilter = filter || 'all';
      document.querySelectorAll('.issue-filter-btn').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-status') === this.issueStatusFilter);
      });
      this.openIssuesHubModal();
    }

    openAddIssueModal() {
      openModal('add-issue-modal');
    }

    renderIssuesHub() {
      const listEl = document.getElementById('issues-list-container');
      const countAllEl = document.getElementById('issue-count-all');
      const countUnsolvedEl = document.getElementById('issue-count-unsolved');
      const countSolvedEl = document.getElementById('issue-count-solved');
      const countTextEl = document.getElementById('issues-header-count-text');

      const issues = store.getIssues();
      const allCount = issues.length;
      const unsolvedCount = issues.filter(i => i.status === 'unsolved').length;
      const solvedCount = issues.filter(i => i.status === 'solved').length;

      if (countAllEl) countAllEl.textContent = allCount;
      if (countUnsolvedEl) countUnsolvedEl.textContent = unsolvedCount;
      if (countSolvedEl) countSolvedEl.textContent = solvedCount;

      if (countTextEl) {
        countTextEl.textContent = `${unsolvedCount} unsolved of ${allCount} total`;
      }

      let filtered = [...issues];

      // Status filter
      if (this.issueStatusFilter === 'unsolved') {
        filtered = filtered.filter(i => i.status === 'unsolved');
      } else if (this.issueStatusFilter === 'solved') {
        filtered = filtered.filter(i => i.status === 'solved');
      }

      // Priority filter (High, Medium, Low; legacy Urgent -> High)
      if (this.issuePriorityFilter !== 'all') {
        filtered = filtered.filter(i => {
          let p = i.priority || 'Medium';
          if (p === 'Urgent') p = 'High';
          return p === this.issuePriorityFilter;
        });
      }

      // Search filter
      if (this.issueSearchTerm) {
        const q = this.issueSearchTerm;
        filtered = filtered.filter(i =>
          (i.title && i.title.toLowerCase().includes(q)) ||
          (i.description && i.description.toLowerCase().includes(q)) ||
          (i.creatorName && i.creatorName.toLowerCase().includes(q)) ||
          (i.category && i.category.toLowerCase().includes(q))
        );
      }

      // Sorting
      if (this.issueSortBy === 'newest') {
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (this.issueSortBy === 'efforts') {
        filtered.sort((a, b) => (b.efforts?.length || 0) - (a.efforts?.length || 0));
      } else if (this.issueSortBy === 'priority') {
        const pMap = { High: 3, Medium: 2, Low: 1, Urgent: 3 };
        filtered.sort((a, b) => (pMap[b.priority] || 0) - (pMap[a.priority] || 0));
      }

      if (!listEl) return;

      if (filtered.length === 0) {
        listEl.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 2.5rem 1rem; color: var(--text-muted); background: var(--bg-surface-alt); border-radius: var(--radius-card); border: 1px dashed var(--border-color);">
            <div style="font-size: 1.1rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.35rem;">No matching issues found</div>
            <p style="font-size: 0.85rem; margin-bottom: 1rem;">No issues match your current filter or search criteria.</p>
            <button type="button" class="btn btn-primary btn-sm" onclick="window.appController.openAddIssueModal()">+ Raise New Issue</button>
          </div>
        `;
        return;
      }

      listEl.innerHTML = filtered.map(iss => {
        const effortCount = iss.efforts?.length || 0;
        const isSolved = iss.status === 'solved';

        let priority = iss.priority || 'Medium';
        if (priority === 'Urgent') priority = 'High';
        if (!['High', 'Medium', 'Low'].includes(priority)) priority = 'Medium';
        const priorityClass = `priority-${priority.toLowerCase()}`;
        const statusClass = isSolved ? 'status-solved' : 'status-unsolved';

        const reporterName = iss.creatorName || 'Staff Member';
        const reporterInitials = reporterName.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

        return `
          <div class="issue-card ${priorityClass} ${statusClass}" onclick="window.appController.openIssueDetail('${iss.id}')" role="button" tabindex="0" aria-label="Issue: ${escapeHtml(iss.title)}">
            <div>
              <div class="issue-card-top-badges">
                <span class="issue-status-pill ${isSolved ? 'status-pill-solved' : 'status-pill-unsolved'}">${isSolved ? 'Solved' : 'Unsolved'}</span>
                <span class="issue-priority-pill prio-${priority.toLowerCase()}-pill">${priority} Priority</span>
              </div>
              <div class="issue-category-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                <span>${escapeHtml(iss.category || 'General')}</span>
              </div>
              <h4 class="issue-card-title">${escapeHtml(iss.title)}</h4>
              <p class="issue-card-desc">${escapeHtml(iss.description)}</p>
            </div>
            <div>
              <div class="issue-card-divider"></div>
              <div class="issue-card-footer">
                <div class="issue-reporter-info">
                  <div class="reporter-avatar">${reporterInitials}</div>
                  <span class="reporter-name">${escapeHtml(reporterName)}</span>
                </div>
                <div class="issue-effort-pill">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="12" y1="8" x2="12" y2="14"/><line x1="9" y1="11" x2="15" y2="11"/></svg>
                  <span>${effortCount} effort${effortCount === 1 ? '' : 's'}</span>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    handleAddIssueSubmit(e) {
      e.preventDefault();
      const title = (document.getElementById('issue-title-input') || document.getElementById('new-issue-title'))?.value || '';
      const category = (document.getElementById('issue-category-select') || document.getElementById('new-issue-category'))?.value || 'General Discipline';
      const priority = (document.getElementById('issue-priority-select') || document.getElementById('new-issue-priority'))?.value || 'Medium';
      const description = (document.getElementById('issue-desc-input') || document.getElementById('new-issue-desc'))?.value || '';

      if (!title.trim() || !description.trim()) {
        showToast('Please provide an issue title and description', 'error');
        return;
      }

      const iss = store.addIssue({ title, description, category, priority });
      showToast(`Issue created: ${iss.title}`, 'success');
      document.getElementById('add-issue-form').reset();
      closeModal('add-issue-modal');
      this.renderAll();
    }

    openIssueDetail(issueId) {
      this.currentViewingIssueId = issueId;
      this.renderIssueDetail(issueId);
      openModal('issue-detail-modal');
    }

    renderIssueDetail(issueId) {
      const issue = store.getIssue(issueId);
      if (!issue) return;

      const user = window.authManager.getCurrentUser();
      const isCreatorOrAdmin = user.role === 'Admin' || user.id === issue.creatorId;

      document.getElementById('detail-issue-title').textContent = issue.title;
      document.getElementById('detail-issue-category').textContent = issue.category;
      document.getElementById('detail-issue-priority').textContent = `${issue.priority} Priority`;
      document.getElementById('detail-issue-priority').className = `issue-priority-pill prio-${(issue.priority || 'Medium').toLowerCase()}-pill`;
      document.getElementById('detail-issue-desc').textContent = issue.description;

      const statusBadge = document.getElementById('detail-issue-status');
      const isSolved = issue.status === 'solved';
      statusBadge.textContent = isSolved ? 'Solved' : 'Unsolved';
      statusBadge.className = `issue-status-pill ${isSolved ? 'status-pill-solved' : 'status-pill-unsolved'}`;

      document.getElementById('detail-issue-creator').textContent = `${issue.creatorName} (${issue.creatorRole}) on ${formatDateTime(issue.createdAt)}`;

      // Solve / Reopen Action Container
      const solveBtnContainer = document.getElementById('detail-solve-btn-container');
      if (solveBtnContainer) {
        if (isSolved) {
          solveBtnContainer.innerHTML = `
            <div style="background: var(--issue-solved-bg); border: 1px solid #BBF7D0; border-radius: var(--radius-control); padding: 0.75rem 1rem; width: 100%; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem;">
              <span style="font-size: 0.84rem; color: #166534; font-weight: 600;">
                ✓ Solved by ${escapeHtml(issue.solvedByName || 'Admin')} on ${formatDateTime(issue.solvedAt)}
              </span>
              ${isCreatorOrAdmin ? `<button id="reopen-issue-btn" class="btn btn-secondary btn-sm" onclick="window.appController.handleReopenIssue('${issue.id}')"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg> Reopen Issue</button>` : ''}
            </div>
          `;
        } else if (isCreatorOrAdmin) {
          solveBtnContainer.innerHTML = `
            <button id="solve-issue-btn" class="btn btn-primary btn-sm" onclick="window.appController.handleSolveIssue('${issue.id}')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> Mark as Solved
            </button>
          `;
        } else {
          solveBtnContainer.innerHTML = '';
        }
      }

      // Render Efforts Timeline
      const effortsList = document.getElementById('detail-efforts-list');
      const efforts = issue.efforts || [];

      if (effortsList) {
        if (efforts.length === 0) {
          effortsList.innerHTML = `<p style="font-size: 0.85rem; color: var(--text-muted); font-style: italic; padding: 0.5rem 0;">No staff actions recorded yet. Use the form above to log your contribution.</p>`;
        } else {
          effortsList.innerHTML = efforts.map(eff => {
            const canEdit = user.id === eff.memberId;
            const canDelete = user.role === 'Admin' || user.id === eff.memberId;
            return `
              <div class="effort-card" id="effort-card-${eff.id}">
                <div class="effort-header">
                  <div class="effort-author-wrap">
                    <span>${escapeHtml(eff.memberName)}</span>
                    <span class="role-badge ${eff.memberRole === 'Admin' ? 'role-badge-admin' : 'role-badge-member'}">${eff.memberRole}</span>
                  </div>
                  <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <span>${formatDateTime(eff.timestamp)}</span>
                    ${canDelete ? `<button type="button" onclick="window.appController.handleDeleteEffort('${issue.id}', '${eff.id}')" title="Delete effort" style="color: #EF4444; font-size: 1.1rem; line-height: 1;">&times;</button>` : ''}
                  </div>
                </div>
                <div class="effort-text" id="effort-text-${eff.id}">${escapeHtml(eff.text)}</div>
              </div>
            `;
          }).join('');
        }
      }
    }

    handleAddEffortSubmit(e) {
      e.preventDefault();
      if (!this.currentViewingIssueId) return;

      const input = document.getElementById('new-effort-text');
      const text = input.value.trim();
      if (!text) return;

      store.addEffortToIssue(this.currentViewingIssueId, text);
      input.value = '';
      showToast('Effort contribution logged', 'success');
      this.renderIssueDetail(this.currentViewingIssueId);
      this.renderIssuesHub();
    }

    handleDeleteEffort(issueId, effortId) {
      showConfirmModal('Delete Effort', 'Are you sure you want to remove this logged contribution?', 'Delete', () => {
        store.deleteEffort(issueId, effortId);
        showToast('Effort entry removed', 'success');
        this.renderIssueDetail(issueId);
        this.renderIssuesHub();
      });
    }

    handleSolveIssue(issueId) {
      showConfirmModal('Mark Issue as Solved', 'Has this institutional issue been satisfactorily resolved?', 'Confirm Solved', () => {
        store.solveIssue(issueId);
        showToast('Issue marked as solved!', 'success');
        this.renderIssueDetail(issueId);
        this.renderIssuesHub();
      });
    }

    handleReopenIssue(issueId) {
      store.reopenIssue(issueId);
      showToast('Issue reopened for follow-up', 'success');
      this.renderIssueDetail(issueId);
      this.renderIssuesHub();
    }

    // --- Helper: Filter violations by date range ---
    filterViolationsByDate(vList, range, fromStr, toStr) {
      if (!range || range === 'total') return vList;
      const now = new Date();
      let cutoff = null;
      if (range === 'today') {
        cutoff = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      } else if (range === '3d') {
        cutoff = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
      } else if (range === '1w') {
        cutoff = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      } else if (range === 'month') {
        return vList.filter(v => {
          const d = new Date(v.timestamp);
          return !isNaN(d.getTime()) && d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
        });
      } else if (range === '1m') {
        cutoff = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      } else if (range === 'custom') {
        const from = fromStr ? new Date(fromStr) : null;
        const to = toStr ? new Date(toStr + 'T23:59:59') : null;
        return vList.filter(v => {
          const d = new Date(v.timestamp);
          if (from && d < from) return false;
          if (to && d > to) return false;
          return true;
        });
      }
      if (!cutoff) return vList;
      return vList.filter(v => new Date(v.timestamp) >= cutoff);
    }

    // --- Helper: Get severity level from score percentage ---
    getLevelFromScore(scorePct) {
      let status, levelClass, color;
      if (scorePct >= 75) {
        status = 'Ultra'; levelClass = 'level-ultra'; color = '#581C87';
      } else if (scorePct >= 45) {
        status = 'Extreme'; levelClass = 'level-extreme'; color = '#DC2626';
      } else if (scorePct >= 25) {
        status = 'High'; levelClass = 'level-high'; color = '#EA580C';
      } else if (scorePct >= 12) {
        status = 'Medium'; levelClass = 'level-medium'; color = '#D97706';
      } else if (scorePct >= 5) {
        status = 'Low'; levelClass = 'level-low'; color = '#65A30D';
      } else {
        status = 'Safe'; levelClass = 'level-clean'; color = '#16A34A';
      }
      return { status, levelClass, color };
    }

    initPrimaryStudentSuggestions() {
      const input = document.getElementById('v-student-name');
      const box = document.getElementById('vf-primary-student-suggestions');
      if (!input || !box || input.dataset.suggestBound) return;
      input.dataset.suggestBound = '1';

      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        if (!q) {
          box.classList.remove('active');
          box.innerHTML = '';
          return;
        }
        const students = store.getStudents();
        const starts = [];
        const contains = [];
        for (const s of students) {
          const n = s.name.toLowerCase();
          if (n.startsWith(q)) starts.push(s);
          else if (n.includes(q) || (s.classSection || '').toLowerCase().includes(q) || (s.rollNo || '').toLowerCase().includes(q)) contains.push(s);
        }
        const matches = [...starts, ...contains].slice(0, 8);
        if (matches.length === 0) {
          box.classList.remove('active');
          box.innerHTML = '';
          return;
        }
        box.innerHTML = matches.map(s => `
          <div class="v-suggest-item" role="option" onmousedown="event.preventDefault(); window.appController.selectPrimaryStudentSuggestion('${s.id}')" onclick="window.appController.selectPrimaryStudentSuggestion('${s.id}')">
            <span class="v-suggest-name">${escapeHtml(s.name)}</span>
            <span class="v-suggest-meta">${escapeHtml(s.classSection || '-')} · #${escapeHtml(s.rollNo || 'N/A')}</span>
          </div>
        `).join('');
        box.classList.add('active');
      });

      document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !box.contains(e.target)) {
          box.classList.remove('active');
        }
      });
    }

    selectPrimaryStudentSuggestion(studentId) {
      const s = store.getStudent(studentId);
      const box = document.getElementById('vf-primary-student-suggestions');
      if (box) box.classList.remove('active');
      if (!s) return;
      const nameEl = document.getElementById('v-student-name');
      const fatherEl = document.getElementById('v-father-name');
      const phoneEl = document.getElementById('v-parent-phone');
      const idEl = document.getElementById('v-student-id');
      const selEl = document.getElementById('v-student-select');
      if (nameEl) nameEl.value = s.name;
      if (fatherEl) fatherEl.value = s.fatherName || '';
      if (phoneEl) phoneEl.value = s.guardianPhone || '';
      if (idEl) idEl.value = s.id;
      if (selEl) selEl.value = s.id;
      this.setClassValue(s.classSection || '');
    }

    initInvolvedStudentPicker() {
      this.involvedStudentIds = this.involvedStudentIds || new Set();
      const input = document.getElementById('vf-involved-search');
      const box = document.getElementById('vf-involved-suggestions');
      if (!input || !box || input.dataset.bound) return;
      input.dataset.bound = '1';

      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        if (!q) {
          box.classList.remove('active');
          box.innerHTML = '';
          return;
        }
        const primaryId = document.getElementById('v-student-id')?.value || '';
        const matches = store.getStudents()
          .filter(s => s.id !== primaryId && !this.involvedStudentIds.has(s.id))
          .filter(s => s.name.toLowerCase().includes(q) || (s.classSection || '').toLowerCase().includes(q) || (s.rollNo || '').toLowerCase().includes(q))
          .slice(0, 8);
        if (matches.length === 0) {
          box.classList.remove('active');
          box.innerHTML = '';
          return;
        }
        box.innerHTML = matches.map(s => `
          <div class="v-suggest-item" role="option" onmousedown="event.preventDefault(); window.appController.addInvolvedStudent('${s.id}')" onclick="window.appController.addInvolvedStudent('${s.id}')">
            <span class="v-suggest-name">${escapeHtml(s.name)}</span>
            <span class="v-suggest-meta">${escapeHtml(s.classSection || '-')} · #${escapeHtml(s.rollNo || 'N/A')}</span>
          </div>
        `).join('');
        box.classList.add('active');
      });

      document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !box.contains(e.target)) {
          box.classList.remove('active');
        }
      });
    }

    addInvolvedStudent(studentId) {
      this.involvedStudentIds = this.involvedStudentIds || new Set();
      this.involvedStudentIds.add(studentId);
      const input = document.getElementById('vf-involved-search');
      const box = document.getElementById('vf-involved-suggestions');
      if (input) input.value = '';
      if (box) box.classList.remove('active');
      this.renderInvolvedChips();
    }

    removeInvolvedStudent(studentId) {
      if (this.involvedStudentIds) this.involvedStudentIds.delete(studentId);
      this.renderInvolvedChips();
    }

    renderInvolvedChips() {
      const wrap = document.getElementById('vf-involved-chips');
      if (!wrap) return;
      const ids = Array.from(this.involvedStudentIds || []);
      wrap.innerHTML = ids.map(id => {
        const s = store.getStudent(id);
        if (!s) return '';
        return `
          <span class="vf-involved-chip">
            <span>${escapeHtml(s.name)} (${escapeHtml(s.classSection || '-')})</span>
            <button type="button" onclick="window.appController.removeInvolvedStudent('${s.id}')" aria-label="Remove ${escapeHtml(s.name)}">&times;</button>
          </span>
        `;
      }).join('');
    }

    initCustomDropdowns() {
      const iconSvgs = {
        'violations-class-filter': '<svg class="v-dd-pill-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
        'violations-sort-by': '<svg class="v-dd-pill-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
        'violations-rank-filter': '<svg class="v-dd-pill-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        'violations-date-filter': '<svg class="v-dd-pill-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
      };
      const configs = [
        { id: 'violations-class-filter', cls: 'dd-blue', def: 'all' },
        { id: 'violations-sort-by', cls: 'dd-crimson', def: 'most-violent' },
        { id: 'violations-rank-filter', cls: 'dd-purple', def: 'all' },
        { id: 'violations-date-filter', cls: 'dd-teal', def: 'total' }
      ];
      configs.forEach(({ id, cls, def }) => {
        const sel = document.getElementById(id);
        if (!sel || sel.dataset.customized) return;
        sel.dataset.customized = '1';
        sel.dataset.defaultVal = def;
        sel.style.display = 'none';

        const wrap = document.createElement('div');
        wrap.className = 'v-custom-dropdown';
        wrap.dataset.for = id;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `v-custom-btn ${cls}`;
        btn.innerHTML = `${iconSvgs[id] || ''}<span class="v-dd-label"></span><svg class="v-dd-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`;

        const menu = document.createElement('div');
        menu.className = 'v-custom-menu';

        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const wasOpen = wrap.classList.contains('open');
          document.querySelectorAll('.v-custom-dropdown.open').forEach(d => d.classList.remove('open'));
          if (!wasOpen) wrap.classList.add('open');
        });

        wrap.appendChild(btn);
        wrap.appendChild(menu);
        sel.parentNode.insertBefore(wrap, sel.nextSibling);
        this.syncCustomDropdown(id);
      });

      if (!this._customDdOutsideBound) {
        this._customDdOutsideBound = true;
        document.addEventListener('click', () => {
          document.querySelectorAll('.v-custom-dropdown.open').forEach(d => d.classList.remove('open'));
        });
      }
    }

    syncCustomDropdown(id) {
      const sel = document.getElementById(id);
      const wrap = document.querySelector(`.v-custom-dropdown[data-for="${id}"]`);
      if (!sel || !wrap) return;
      const btn = wrap.querySelector('.v-custom-btn');
      const labelEl = wrap.querySelector('.v-dd-label');
      const menu = wrap.querySelector('.v-custom-menu');
      const selectedOpt = sel.options[sel.selectedIndex] || sel.options[0];
      if (labelEl && selectedOpt) labelEl.textContent = selectedOpt.textContent;
      if (btn) {
        const defVal = sel.dataset.defaultVal || 'all';
        btn.classList.toggle('is-active', sel.value !== defVal);
      }
      if (menu) {
        menu.innerHTML = Array.from(sel.options).map(opt => `
          <button type="button" class="v-custom-option ${opt.value === sel.value ? 'selected' : ''}" data-val="${escapeHtml(opt.value)}">${escapeHtml(opt.textContent)}</button>
        `).join('');
        menu.querySelectorAll('.v-custom-option').forEach(optBtn => {
          optBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            sel.value = optBtn.getAttribute('data-val');
            wrap.classList.remove('open');
            sel.dispatchEvent(new Event('change'));
            this.syncCustomDropdown(id);
          });
        });
      }
    }

    clearAllViolationFilters() {
      this.violationsSearchTerm = '';
      this.violationsClassFilter = 'all';
      this.violationsRankFilter = 'all';
      this.violationsDateFilter = 'total';
      this.violationsDateFrom = '';
      this.violationsDateTo = '';
      this.violationsSortBy = 'most-violent';
      this.violationsViewMode = 'table';
      this.violationsPage = 1;

      const sInp = document.getElementById('violations-search-input');
      const sClr = document.getElementById('v-search-clear-btn');
      if (sInp) sInp.value = '';
      if (sClr) sClr.style.display = 'none';
      const customBox = document.getElementById('violations-custom-dates');
      if (customBox) customBox.classList.remove('active');
      const df = document.getElementById('violations-date-from');
      const dt = document.getElementById('violations-date-to');
      if (df) df.value = '';
      if (dt) dt.value = '';

      const assigns = {
        'violations-class-filter': 'all',
        'violations-sort-by': 'most-violent',
        'violations-rank-filter': 'all',
        'violations-date-filter': 'total'
      };
      Object.entries(assigns).forEach(([id, val]) => {
        const el = document.getElementById(id);
        if (el) { el.value = val; this.syncCustomDropdown(id); }
      });

      this.renderAllViolationsTable();
    }

    setInsightsTab(tab) {
      this.activeInsightsTab = tab || 'summary';
      document.querySelectorAll('.v-insight-tab[data-tab]').forEach(btn => {
        const isMatch = btn.getAttribute('data-tab') === this.activeInsightsTab;
        btn.classList.toggle('active', isMatch);
        btn.setAttribute('aria-selected', String(isMatch));
      });
      const panels = {
        summary: document.getElementById('v-widget-insights'),
        classes: document.getElementById('v-widget-class-ring'),
        ranks: document.getElementById('v-widget-rank-ring')
      };
      Object.entries(panels).forEach(([key, el]) => {
        if (!el) return;
        const show = key === this.activeInsightsTab;
        el.style.display = show ? 'block' : 'none';
        el.classList.toggle('active', show);
      });
    }

    exportFilteredViolationsCSV() {
      const list = Array.isArray(this._lastFilteredViolations) && this._lastFilteredViolations.length > 0
        ? this._lastFilteredViolations.map(item => item.v || item)
        : store.getViolations();
      const headers = ['Violation ID', 'Student Name', 'Class', 'Severity', 'Details', 'Logged By', 'Role', 'Timestamp'];
      const rows = list.map(v => [v.id, v.studentName, v.classSection, v.severity, v.details, v.memberName, v.memberRole || 'Member', formatDateTime(v.timestamp)]);
      downloadCSV('Hadi_Violations_Filtered_Log.csv', headers, rows);
      showToast(`Exported ${list.length} violation record(s) to CSV`, 'success');
    }

    renderViolationsSearchSuggestions(query) {
      const box = document.getElementById('violations-search-suggestions');
      if (!box) return;
      const q = (query || '').trim().toLowerCase();
      if (!q) {
        box.classList.remove('active');
        box.innerHTML = '';
        return;
      }

      const students = store.getStudents();
      const clsFilter = (this.violationsClassFilter || 'all').toLowerCase();
      const startsWith = [];
      const contains = [];

      for (const s of students) {
        const sClass = (s.classSection || '').toLowerCase();
        if (clsFilter !== 'all' && sClass !== clsFilter) continue;
        const nameLower = s.name.toLowerCase();
        const rollLower = (s.rollNo || '').toLowerCase();
        if (nameLower.startsWith(q)) {
          startsWith.push(s);
        } else if (nameLower.includes(q) || rollLower.includes(q) || sClass.includes(q)) {
          contains.push(s);
        }
      }

      const matches = [...startsWith, ...contains].slice(0, 8);
      if (matches.length === 0) {
        box.classList.remove('active');
        box.innerHTML = '';
        return;
      }

      box.innerHTML = matches.map(s => `
        <div class="v-suggest-item" role="option" onclick="window.appController.selectSearchSuggestion('${escapeHtml(s.name).replace(/'/g, "\\'")}')">
          <span class="v-suggest-name">${escapeHtml(s.name)}</span>
          <span class="v-suggest-meta">${escapeHtml(s.classSection || '-')} · #${escapeHtml(s.rollNo || 'N/A')}</span>
        </div>
      `).join('');
      box.classList.add('active');
    }

    selectSearchSuggestion(name) {
      const input = document.getElementById('violations-search-input');
      const box = document.getElementById('violations-search-suggestions');
      const clr = document.getElementById('v-search-clear-btn');
      if (input) input.value = name;
      if (clr) clr.style.display = name ? 'inline-flex' : 'none';
      if (box) box.classList.remove('active');
      this.violationsSearchTerm = (name || '').toLowerCase().trim();
      this.violationsPage = 1;
      this.renderAllViolationsTable();
    }

    // --- All Violations Log / Records View ---
    openAllViolationsModal(filter = {}) {
      if (filter.severity) this.violationsSeverityFilter = filter.severity;
      if (filter.classSection) this.violationsClassFilter = filter.classSection;
      this.violationsPage = 1;
      this.showView('violations');
      this.renderAllViolationsTable();
    }

    renderViolationsKPIs(allViolations, students) {
      // Card 1: Total Violations (live dataset count + comparison of last 7d vs prior 7d)
      const totalValEl = document.getElementById('v-kpi-total-val');
      const totalDeltaEl = document.getElementById('v-kpi-total-delta');
      const now = new Date();
      const dayMs = 24 * 60 * 60 * 1000;
      const tNow = now.getTime();
      let last7d = 0;
      let prev7d = 0;
      for (const v of allViolations) {
        const ts = new Date(v.timestamp).getTime();
        if (isNaN(ts)) continue;
        const age = tNow - ts;
        if (age >= 0 && age <= 7 * dayMs) last7d++;
        else if (age > 7 * dayMs && age <= 14 * dayMs) prev7d++;
      }
      if (totalValEl) totalValEl.textContent = String(allViolations.length);
      if (totalDeltaEl) {
        if (prev7d > 0) {
          const diff = last7d - prev7d;
          totalDeltaEl.textContent = diff >= 0 ? `+${diff} vs prior 7d` : `${diff} vs prior 7d`;
          totalDeltaEl.style.display = 'inline-block';
        } else if (last7d > 0) {
          totalDeltaEl.textContent = `${last7d} last 7d`;
          totalDeltaEl.style.display = 'inline-block';
        } else {
          totalDeltaEl.style.display = 'none';
        }
      }

      // Card 2: Most Violent Student (highest weighted severity score, tie-break by count -> name)
      const topCard = document.getElementById('v-kpi-top-student');
      const topValEl = document.getElementById('v-kpi-top-val');
      const topSubEl = document.getElementById('v-kpi-top-sub');
      const stdTotals = new Map();
      for (const v of allViolations) {
        const s = store.getStudent(v.studentId);
        if (!stdTotals.has(v.studentId)) {
          stdTotals.set(v.studentId, {
            id: v.studentId,
            name: v.studentName || s?.name || 'Student',
            cls: v.classSection || s?.classSection || '-',
            pts: 0,
            count: 0
          });
        }
        const entry = stdTotals.get(v.studentId);
        entry.pts += (SEVERITY_CONFIG[v.severity] || SEVERITY_CONFIG.Medium).points;
        entry.count += 1;
      }
      const topStudent = Array.from(stdTotals.values())
        .sort((a, b) => b.pts - a.pts || b.count - a.count || a.name.localeCompare(b.name))[0];

      if (topStudent) {
        const idxPct = Math.min(100, Math.round(topStudent.pts));
        if (topValEl) topValEl.textContent = `${idxPct}%`;
        if (topSubEl) topSubEl.textContent = `${topStudent.name} · ${topStudent.cls} (${topStudent.count})`;
        if (topCard) {
          topCard.disabled = false;
          topCard.onclick = () => this.openStudentProfile(topStudent.id, false);
        }
      } else {
        if (topValEl) topValEl.textContent = '0%';
        if (topSubEl) topSubEl.textContent = 'No student infractions recorded';
        if (topCard) {
          topCard.disabled = true;
          topCard.onclick = null;
        }
      }

      // Card 3: Overall Conduct Score (real arithmetic mean of (100 - demeritScore%) across enrolled students)
      const conductValEl = document.getElementById('v-kpi-conduct-val');
      const conductSubEl = document.getElementById('v-kpi-conduct-sub');
      if (students.length > 0) {
        let sumConduct = 0;
        let cleanCount = 0;
        for (const s of students) {
          const m = store.getStudentMetrics(s.id);
          const pct = Math.max(0, Math.min(100, m ? m.scorePercentage : 0));
          sumConduct += (100 - pct);
          if (!m || m.totalViolations === 0) cleanCount++;
        }
        const meanConduct = Math.round(sumConduct / students.length);
        if (conductValEl) conductValEl.textContent = `${meanConduct}%`;
        if (conductSubEl) conductSubEl.textContent = `${cleanCount}/${students.length} Clean`;
      } else {
        if (conductValEl) conductValEl.textContent = 'N/A';
        if (conductSubEl) conductSubEl.textContent = 'No roster';
      }

      // Card 4: This Month (violations in current calendar year & month + real 7-day spark bars)
      const monthValEl = document.getElementById('v-kpi-month-val');
      const monthSubEl = document.getElementById('v-kpi-month-sub');
      const monthSparkEl = document.getElementById('v-kpi-month-spark');
      const curYear = now.getFullYear();
      const curMonth = now.getMonth();
      const thisMonthViolations = allViolations.filter(v => {
        const d = new Date(v.timestamp);
        return !isNaN(d.getTime()) && d.getFullYear() === curYear && d.getMonth() === curMonth;
      });
      if (monthValEl) monthValEl.textContent = String(thisMonthViolations.length);
      const monthLabel = now.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      const last30Count = this.filterViolationsByDate(allViolations, '1m').length;
      if (monthSubEl) monthSubEl.textContent = `${monthLabel} · Last 30d: ${last30Count}`;

      if (monthSparkEl) {
        // Compute 7 latest distinct active days (or last 7 days if empty)
        const dayCounts = new Map();
        for (const v of allViolations) {
          const d = new Date(v.timestamp);
          if (!isNaN(d.getTime())) {
            const k = d.toISOString().slice(0, 10);
            dayCounts.set(k, (dayCounts.get(k) || 0) + 1);
          }
        }
        const keys = Array.from(dayCounts.keys()).sort().slice(-7);
        const vals = keys.length > 0 ? keys.map(k => dayCounts.get(k)) : [0, 0, 0, 0, 0, 0, 0];
        const maxBar = Math.max(...vals, 1);
        monthSparkEl.innerHTML = vals.map(v => {
          const hPct = Math.max(18, Math.round((v / maxBar) * 100));
          return `<span class="v-kpi-bar" style="height:${hPct}%;opacity:${v === 0 ? 0.28 : 0.9};"></span>`;
        }).join('');
      }
    }

    renderAllViolationsTable() {
      const container = document.getElementById('violations-student-boxes-grid');
      const countHeader = document.getElementById('violations-header-count-text');
      const footerCount = document.getElementById('violations-footer-count');
      const pageButtonsEl = document.getElementById('violations-page-buttons');
      const paginationBar = document.getElementById('violations-pagination-bar');
      const clearBtn = document.getElementById('v-clear-filters-btn');
      const filterBadge = document.getElementById('v-active-filter-badge');
      const modeBtn = document.getElementById('v-class-mode-btn');
      if (!container) return;

      const allViolations = store.getViolations();
      const students = store.getStudents();
      const user = window.authManager.getCurrentUser();

      this.renderViolationsKPIs(allViolations, students);
      this.renderViolationsAnalytics(allViolations, students);

      // Collect sorted classes from students (natural grade sort)
      const classes = new Set();
      for (const s of students) {
        if (s.classSection) classes.add(s.classSection.trim());
      }
      const sortedClasses = Array.from(classes).sort((a, b) => {
        const na = parseInt(a, 10) || 999;
        const nb = parseInt(b, 10) || 999;
        return na !== nb ? na - nb : a.localeCompare(b);
      });

      const classSelect = document.getElementById('violations-class-filter');
      if (classSelect) {
        const currentVal = this.violationsClassFilter || 'all';
        classSelect.innerHTML = '<option value="all">All Classes</option>' +
          sortedClasses.map(c => `<option value="${escapeHtml(c)}" ${currentVal === c ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('');
        classSelect.value = currentVal;
        this.syncCustomDropdown('violations-class-filter');
      }

      // Active filter count badge & clear button
      let activeCount = 0;
      if (this.violationsSearchTerm) activeCount++;
      if (this.violationsClassFilter && this.violationsClassFilter !== 'all') activeCount++;
      if (this.violationsRankFilter && this.violationsRankFilter !== 'all') activeCount++;
      if (this.violationsDateFilter && this.violationsDateFilter !== 'total') activeCount++;
      if (this.violationsSortBy && this.violationsSortBy !== 'most-violent') activeCount++;
      if (filterBadge) {
        filterBadge.textContent = String(activeCount);
        filterBadge.style.display = activeCount > 0 ? 'inline-flex' : 'none';
      }
      if (clearBtn) {
        clearBtn.style.display = activeCount > 0 ? 'inline-flex' : 'none';
      }

      const qTerm = (this.violationsSearchTerm || '').trim().toLowerCase();
      const matchedSearchedClass = (!this.violationsClassFilter || this.violationsClassFilter === 'all') && qTerm
        ? sortedClasses.find(c => c.toLowerCase() === qTerm)
        : null;
      const activeClassFilter = (this.violationsClassFilter && this.violationsClassFilter !== 'all')
        ? this.violationsClassFilter
        : matchedSearchedClass;

      if (modeBtn) {
        modeBtn.style.display = activeClassFilter ? 'inline-flex' : 'none';
        modeBtn.classList.toggle('active', this.violationsViewMode === 'boxes');
        modeBtn.querySelector('span').textContent = this.violationsViewMode === 'boxes' ? 'Table View' : 'Class Boxes';
      }

      // MODE 1 (Optional Toggle when a specific class is selected): Colored Student Boxes Grid
      if (activeClassFilter && this.violationsViewMode === 'boxes') {
        container.className = 'v-table-container student-boxes-backdrop';
        if (paginationBar) paginationBar.style.display = 'none';
        const studentMap = new Map();
        for (const s of students) {
          const sClass = (s.classSection || '').toLowerCase();
          if (sClass !== activeClassFilter.toLowerCase()) continue;
          if (this.violationsSearchTerm && !matchedSearchedClass) {
            if (!s.name.toLowerCase().includes(qTerm) && !sClass.includes(qTerm) && !(s.rollNo || '').toLowerCase().includes(qTerm)) continue;
          }
          const studentViolations = store.getStudentViolations(s.id);
          const dateFiltered = this.filterViolationsByDate(studentViolations, this.violationsDateFilter, this.violationsDateFrom, this.violationsDateTo);
          let totalPts = 0;
          for (const v of dateFiltered) {
            totalPts += (SEVERITY_CONFIG[v.severity] || SEVERITY_CONFIG.Medium).points;
          }
          const scorePct = Math.min(100, Math.round(totalPts));
          const lvl = this.getLevelFromScore(scorePct);
          if (this.violationsRankFilter !== 'all' && lvl.status !== this.violationsRankFilter) continue;

          studentMap.set(s.id, { student: s, scorePct, lvl, totalIncidents: dateFiltered.length });
        }

        let entries = Array.from(studentMap.values());
        if (this.violationsSortBy === 'most-violent' || this.violationsSortBy === 'newest') {
          entries.sort((a, b) => b.scorePct - a.scorePct || b.totalIncidents - a.totalIncidents || a.student.name.localeCompare(b.student.name));
        } else if (this.violationsSortBy === 'least-violent' || this.violationsSortBy === 'oldest') {
          entries.sort((a, b) => a.scorePct - b.scorePct || a.totalIncidents - b.totalIncidents || a.student.name.localeCompare(b.student.name));
        } else if (this.violationsSortBy === 'most-incidents') {
          entries.sort((a, b) => b.totalIncidents - a.totalIncidents || b.scorePct - a.scorePct || a.student.name.localeCompare(b.student.name));
        } else if (this.violationsSortBy === 'name-asc') {
          entries.sort((a, b) => a.student.name.localeCompare(b.student.name));
        }

        if (countHeader) countHeader.textContent = `${activeClassFilter} · ${entries.length} student${entries.length !== 1 ? 's' : ''}`;
        if (entries.length === 0) {
          container.innerHTML = `<div class="v-empty-state"><div class="v-empty-ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div><h4>No Students Match Filters</h4><p>No students in ${escapeHtml(activeClassFilter)} matched the selected criteria.</p><button type="button" class="v-clear-filters-btn" onclick="window.appController.clearAllViolationFilters()">Clear Filters</button></div>`;
          return;
        }
        container.innerHTML = `<div class="student-boxes-grid">${entries.map(({ student: s, lvl }) => `
          <div class="student-solid-box ${lvl.levelClass}" onclick="window.appController.openStudentProfile('${s.id}', true)" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.appController.openStudentProfile('${s.id}', true);}">
            <div style="font-size:0.98rem;font-weight:700;line-height:1.3;">${escapeHtml(s.name)}</div>
          </div>
        `).join('')}</div>`;
        return;
      }

      // MODE 2 (Default): Professional Disciplinary Violations Table with Full Filtering, Sorting & Pagination
      container.className = 'v-table-container';
      if (paginationBar) paginationBar.style.display = 'flex';

      const dateFiltered = this.filterViolationsByDate(allViolations, this.violationsDateFilter, this.violationsDateFrom, this.violationsDateTo);
      const sevOrder = { Ultra: 5, Extreme: 4, High: 3, Medium: 2, Low: 1 };

      const filtered = [];
      for (let i = 0; i < dateFiltered.length; i++) {
        const v = dateFiltered[i];
        const s = store.getStudent(v.studentId);
        const vClass = (v.classSection || s?.classSection || '').trim();

        if (activeClassFilter && vClass.toLowerCase() !== activeClassFilter.toLowerCase()) continue;
        if (this.violationsRankFilter !== 'all') {
          if (this.violationsRankFilter === 'Safe') continue;
          if (v.severity !== this.violationsRankFilter) continue;
        }
        if (qTerm && !matchedSearchedClass) {
          const studentName = (v.studentName || s?.name || '').toLowerCase();
          const fatherName = (s?.fatherName || '').toLowerCase();
          const rollNo = (s?.rollNo || '').toLowerCase();
          const details = (v.details || '').toLowerCase();
          const member = (v.memberName || '').toLowerCase();
          if (!studentName.includes(qTerm) && !fatherName.includes(qTerm) && !rollNo.includes(qTerm) && !vClass.toLowerCase().includes(qTerm) && !details.includes(qTerm) && !member.includes(qTerm)) {
            continue;
          }
        }
        const metrics = store.getStudentMetrics(v.studentId);
        filtered.push({ v, s, metrics });
      }

      if (this.violationsSortBy === 'most-violent') {
        filtered.sort((a, b) => (sevOrder[b.v.severity] || 0) - (sevOrder[a.v.severity] || 0) || b.metrics.scorePercentage - a.metrics.scorePercentage || new Date(b.v.timestamp) - new Date(a.v.timestamp));
      } else if (this.violationsSortBy === 'least-violent') {
        filtered.sort((a, b) => (sevOrder[a.v.severity] || 0) - (sevOrder[b.v.severity] || 0) || a.metrics.scorePercentage - b.metrics.scorePercentage || new Date(b.v.timestamp) - new Date(a.v.timestamp));
      } else if (this.violationsSortBy === 'most-incidents') {
        filtered.sort((a, b) => b.metrics.totalViolations - a.metrics.totalViolations || new Date(b.v.timestamp) - new Date(a.v.timestamp));
      } else if (this.violationsSortBy === 'name-asc') {
        filtered.sort((a, b) => (a.v.studentName || a.s?.name || '').localeCompare(b.v.studentName || b.s?.name || ''));
      } else if (this.violationsSortBy === 'oldest') {
        filtered.sort((a, b) => new Date(a.v.timestamp) - new Date(b.v.timestamp));
      } else {
        filtered.sort((a, b) => new Date(b.v.timestamp) - new Date(a.v.timestamp));
      }

      this._lastFilteredViolations = filtered;

      if (countHeader) {
        countHeader.textContent = `${filtered.length} of ${allViolations.length} recorded violation${allViolations.length === 1 ? '' : 's'}`;
      }

      // Client-side pagination
      const totalItems = filtered.length;
      const pageSize = this.violationsPageSize || 10;
      const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
      if (this.violationsPage > totalPages) this.violationsPage = totalPages;
      if (this.violationsPage < 1) this.violationsPage = 1;
      const startIndex = (this.violationsPage - 1) * pageSize;
      const pageSlice = filtered.slice(startIndex, startIndex + pageSize);

      if (footerCount) {
        if (totalItems === 0) {
          footerCount.textContent = 'Showing 0 of 0 violations';
        } else {
          footerCount.textContent = `Showing ${startIndex + 1}–${Math.min(startIndex + pageSize, totalItems)} of ${totalItems} violation${totalItems !== 1 ? 's' : ''}`;
        }
      }

      if (pageButtonsEl) {
        if (totalItems === 0) {
          pageButtonsEl.innerHTML = '';
        } else {
          const btns = [];
          btns.push(`<button type="button" class="v-pg-btn" ${this.violationsPage <= 1 ? 'disabled' : ''} onclick="window.appController.goToViolationsPage(${this.violationsPage - 1})" aria-label="Previous page">&larr;</button>`);
          for (let p = 1; p <= totalPages; p++) {
            if (totalPages > 7 && Math.abs(p - this.violationsPage) > 1 && p !== 1 && p !== totalPages) {
              if (p === 2 || p === totalPages - 1) btns.push('<span style="padding:0 3px;color:var(--v-text-muted);font-size:0.74rem;">…</span>');
              continue;
            }
            btns.push(`<button type="button" class="v-pg-btn ${p === this.violationsPage ? 'active' : ''}" onclick="window.appController.goToViolationsPage(${p})">${p}</button>`);
          }
          btns.push(`<button type="button" class="v-pg-btn" ${this.violationsPage >= totalPages ? 'disabled' : ''} onclick="window.appController.goToViolationsPage(${this.violationsPage + 1})" aria-label="Next page">&rarr;</button>`);
          pageButtonsEl.innerHTML = btns.join('');
        }
      }

      if (allViolations.length === 0) {
        container.innerHTML = `
          <div class="v-empty-state">
            <div class="v-empty-ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
            <h4>No Violations Recorded</h4>
            <p>All students currently have clean disciplinary records. Click “+ Add Violation” to log an incident.</p>
            <button type="button" class="v-hdr-cta" style="background:var(--v-crimson);color:#FFFFFF;border-color:var(--v-crimson);" onclick="window.appController.openAddViolationModal()">+ Add Violation</button>
          </div>
        `;
        return;
      }

      if (filtered.length === 0) {
        container.innerHTML = `
          <div class="v-empty-state">
            <div class="v-empty-ico"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg></div>
            <h4>No Matching Violations</h4>
            <p>No records match your current search or filter combination.</p>
            <button type="button" class="v-clear-filters-btn" onclick="window.appController.clearAllViolationFilters()">Clear All Filters</button>
          </div>
        `;
        return;
      }

      const avatarGrads = [
        'linear-gradient(135deg, #D71935, #9E0B22)',
        'linear-gradient(135deg, #7C3AED, #5B21B6)',
        'linear-gradient(135deg, #2563EB, #1D4ED8)',
        'linear-gradient(135deg, #0D9488, #0F766E)',
        'linear-gradient(135deg, #D88A18, #B45309)',
        'linear-gradient(135deg, #E11D48, #BE123C)'
      ];

      const rowsHtml = pageSlice.map((item, idx) => {
        const { v, s } = item;
        const rowNum = startIndex + idx + 1;
        const canDelete = user && user.role === 'Admin';
        const studentName = v.studentName || s?.name || 'Unknown Student';
        const nameParts = studentName.trim().split(/\s+/);
        const initials = (nameParts.length > 1 ? nameParts[0][0] + nameParts[nameParts.length - 1][0] : nameParts[0].slice(0, 2)).toUpperCase();
        const avColor = avatarGrads[(studentName.charCodeAt(0) || idx) % avatarGrads.length];

        const fatherPart = s?.fatherName ? `S/O ${s.fatherName}` : '';
        const rollPart = s?.rollNo ? `Roll: ${s.rollNo}` : '';
        const subMeta = [fatherPart, rollPart].filter(Boolean).join(' · ');

        const classSec = v.classSection || s?.classSection || '-';
        const clsHash = Array.from(classSec).reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 6;
        const sevLower = (v.severity || 'medium').toLowerCase();

        const dObj = new Date(v.timestamp);
        const dateStr = isNaN(dObj.getTime()) ? formatDateTime(v.timestamp) : dObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        const timeStr = isNaN(dObj.getTime()) ? '' : dObj.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

        return `
          <tr onclick="window.appController.openViolationDetail('${v.id}')" title="Click to inspect full violation record">
            <td class="v-row-num">${rowNum}</td>
            <td>
              <div class="v-student-cell">
                <span class="v-student-avatar" style="background:${avColor};" aria-hidden="true">${escapeHtml(initials)}</span>
                <div class="v-student-info">
                  <button type="button" class="v-student-name-btn" onclick="event.stopPropagation(); window.appController.openStudentProfile('${v.studentId}', true)" title="Open ${escapeHtml(studentName)}'s Dossier">
                    ${escapeHtml(studentName)}
                  </button>
                  ${subMeta ? `<div class="v-student-meta">${escapeHtml(subMeta)}</div>` : ''}
                </div>
              </div>
            </td>
            <td>
              <span class="v-class-pill v-cls-${clsHash}">${escapeHtml(classSec)}</span>
            </td>
            <td class="v-datetime-cell">
              <div class="v-datetime-date">${escapeHtml(dateStr)}</div>
              ${timeStr ? `<div>${escapeHtml(timeStr)}</div>` : ''}
            </td>
            <td>
              <div class="v-details-cell" dir="auto" title="${escapeHtml(v.details)}">${escapeHtml(v.details)}</div>
            </td>
            <td>
              <span class="v-sev-badge v-sev-${sevLower}">${escapeHtml(v.severity)}</span>
            </td>
            <td class="v-logged-cell">
              <div class="v-logged-name">${escapeHtml(v.memberName || 'Staff')}</div>
              <div class="v-logged-role">(${escapeHtml(v.memberRole || 'Member')})</div>
            </td>
            <td style="text-align:right;" onclick="event.stopPropagation();">
              <div class="v-actions-cell">
                <button type="button" class="v-row-btn v-btn-view" onclick="window.appController.openViolationDetail('${v.id}')" title="Inspect full details">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  <span>View</span>
                </button>
                ${canDelete ? `
                  <button type="button" class="v-row-btn v-btn-del" onclick="window.appController.handleDeleteViolation('${v.id}')" title="Delete violation record">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                    <span>Delete</span>
                  </button>
                ` : ''}
              </div>
            </td>
          </tr>
        `;
      }).join('');

      container.innerHTML = `
        <div class="v-table-scroll">
          <table class="v-data-table" aria-label="Disciplinary Violations Table">
            <thead>
              <tr>
                <th class="v-row-num">#</th>
                <th><span class="v-th-inner"><svg class="v-th-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> Student</span></th>
                <th><span class="v-th-inner"><svg class="v-th-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg> Class</span></th>
                <th><span class="v-th-inner"><svg class="v-th-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Date &amp; Time</span></th>
                <th><span class="v-th-inner"><svg class="v-th-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><line x1="16" y1="13" x2="8" y2="13"/></svg> Violation Details</span></th>
                <th><span class="v-th-inner"><svg class="v-th-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/></svg> Severity</span></th>
                <th><span class="v-th-inner"><svg class="v-th-ico" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg> Logged By</span></th>
                <th style="text-align:right;">Action</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
    }

    buildDonutSvg(segments, centerValue, centerLabel) {
      const r = 46;
      const circ = 2 * Math.PI * r;
      const total = segments.reduce((sum, s) => sum + s.value, 0);
      let offset = 0;
      const arcs = total > 0 ? segments.filter(s => s.value > 0).map(s => {
        const len = (s.value / total) * circ;
        const arc = `<circle class="v-ring-arc" cx="62" cy="62" r="${r}" fill="none" stroke="${s.color}" stroke-width="14" stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}" transform="rotate(-90 62 62)" stroke-linecap="butt"></circle>`;
        offset += len;
        return arc;
      }).join('') : '';

      return `
        <div class="v-ring-svg-box">
          <svg viewBox="0 0 124 124" width="112" height="112" aria-hidden="true">
            <circle cx="62" cy="62" r="${r}" fill="none" stroke="var(--v-border)" stroke-width="14" opacity="0.6"></circle>
            ${arcs}
          </svg>
          <div class="v-ring-center">
            <div class="v-ring-val">${escapeHtml(String(centerValue))}</div>
            <div class="v-ring-lbl" title="${escapeHtml(String(centerLabel))}">${escapeHtml(String(centerLabel))}</div>
          </div>
        </div>
      `;
    }

    renderViolationsAnalytics(allViolations, students) {
      let filteredViolations = this.filterViolationsByDate(allViolations, this.violationsDateFilter, this.violationsDateFrom, this.violationsDateTo);

      const qTerm = (this.violationsSearchTerm || '').trim().toLowerCase();
      const classesSet = new Set(students.map(s => (s.classSection || '').trim()).filter(Boolean));
      const matchedSearchedClass = (!this.violationsClassFilter || this.violationsClassFilter === 'all') && qTerm
        ? Array.from(classesSet).find(c => c.toLowerCase() === qTerm)
        : null;
      const activeClass = (this.violationsClassFilter && this.violationsClassFilter !== 'all')
        ? this.violationsClassFilter
        : matchedSearchedClass;

      const dateViolations = filteredViolations.filter(v => {
        const s = store.getStudent(v.studentId);
        const vClass = (v.classSection || s?.classSection || '').trim();
        if (activeClass && vClass.toLowerCase() !== activeClass.toLowerCase()) return false;
        if (this.violationsRankFilter && this.violationsRankFilter !== 'all') {
          if (this.violationsRankFilter === 'Safe') return false;
          if (v.severity !== this.violationsRankFilter) return false;
        }
        if (qTerm && !matchedSearchedClass) {
          const sName = (v.studentName || s?.name || '').toLowerCase();
          const fName = (s?.fatherName || '').toLowerCase();
          const roll = (s?.rollNo || '').toLowerCase();
          const det = (v.details || '').toLowerCase();
          if (!sName.includes(qTerm) && !fName.includes(qTerm) && !roll.includes(qTerm) && !vClass.toLowerCase().includes(qTerm) && !det.includes(qTerm)) {
            return false;
          }
        }
        return true;
      });

      // --- CARD 1: Violation Trend (Crimson Interactive Line & Area Chart) ---
      const trendEl = document.getElementById('v-widget-trend-chart');
      const trendBadge = document.getElementById('v-trend-badge');
      if (trendEl) {
        const dayMap = new Map();
        for (const v of dateViolations) {
          const d = new Date(v.timestamp);
          if (isNaN(d.getTime())) continue;
          const key = d.toISOString().slice(0, 10);
          dayMap.set(key, (dayMap.get(key) || 0) + 1);
        }
        const limitDays = this.violationsTrendDays || 7;
        const days = Array.from(dayMap.keys()).sort().slice(-limitDays);
        const vals = days.map(k => dayMap.get(k));

        let trendLabel = 'Steady';
        let trendClass = 'v-analytics-tag is-steady';
        const lineColor = '#D71935';
        if (vals.length >= 2) {
          const mid = Math.floor(vals.length / 2);
          const firstAvg = vals.slice(0, mid).reduce((a, b) => a + b, 0) / mid;
          const secondAvg = vals.slice(mid).reduce((a, b) => a + b, 0) / (vals.length - mid);
          if (secondAvg > firstAvg * 1.05) {
            trendLabel = 'Rising ▲';
            trendClass = 'v-analytics-tag';
          } else if (secondAvg < firstAvg * 0.95) {
            trendLabel = 'Falling ▼';
            trendClass = 'v-analytics-tag is-down';
          }
        }
        if (trendBadge) {
          trendBadge.textContent = trendLabel;
          trendBadge.className = trendClass;
        }

        if (vals.length === 0) {
          trendEl.innerHTML = `<div style="text-align:center;font-size:0.78rem;color:var(--v-text-muted);padding:1.5rem 0;">Not enough violation data for trend</div>`;
        } else {
          const w = 240, h = 114, padX = 16, padY = 20;
          const maxV = Math.max(...vals, 1);
          const pts = vals.map((val, idx) => {
            const x = vals.length === 1 ? w / 2 : padX + (idx * (w - padX * 2)) / (vals.length - 1);
            const y = h - padY - ((val / maxV) * (h - padY * 2));
            return { x, y, val, day: days[idx].slice(5), fullDay: days[idx] };
          });
          const polyPts = pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
          const areaPts = `${pts[0].x.toFixed(1)},${h - padY} ${polyPts} ${pts[pts.length - 1].x.toFixed(1)},${h - padY}`;
          const stepSkip = pts.length > 9 ? 2 : 1;
          const dotsSvg = pts.map((p, i) => `
            <g class="v-trend-pt" tabindex="0" aria-label="${p.fullDay}: ${p.val} violations"
               onmouseenter="var t=document.getElementById('v-trend-tooltip');if(t){t.textContent='${p.fullDay}: ${p.val}';t.classList.add('visible');}"
               onfocus="var t=document.getElementById('v-trend-tooltip');if(t){t.textContent='${p.fullDay}: ${p.val}';t.classList.add('visible');}"
               onmouseleave="document.getElementById('v-trend-tooltip')?.classList.remove('visible')"
               onblur="document.getElementById('v-trend-tooltip')?.classList.remove('visible')">
              <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.2" fill="${lineColor}" stroke="#FFFFFF" stroke-width="1.6" style="cursor:pointer;"></circle>
              ${i % stepSkip === 0 || i === pts.length - 1 ? `<text x="${p.x.toFixed(1)}" y="${(p.y - 7).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="800" fill="var(--v-text)">${p.val}</text>` : ''}
              ${i % stepSkip === 0 || i === pts.length - 1 ? `<text x="${p.x.toFixed(1)}" y="${h - 4}" text-anchor="middle" font-size="8" font-weight="600" fill="var(--v-text-muted)">${p.day}</text>` : ''}
            </g>
          `).join('');
          trendEl.innerHTML = `
            <div id="v-trend-tooltip" class="v-trend-tooltip" role="status"></div>
            <svg viewBox="0 0 ${w} ${h}" width="100%" height="118" style="overflow: visible;" role="img" aria-label="Violation trend chart across recent dates">
              <defs>
                <linearGradient id="vTrendRedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="${lineColor}" stop-opacity="0.26"/>
                  <stop offset="100%" stop-color="${lineColor}" stop-opacity="0.01"/>
                </linearGradient>
              </defs>
              <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="var(--v-border)" stroke-width="1"/>
              ${pts.length > 1 ? `<polygon points="${areaPts}" fill="url(#vTrendRedGrad)"/>` : ''}
              ${pts.length > 1 ? `<polyline class="v-trend-line" points="${polyPts}" fill="none" stroke="${lineColor}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
              ${dotsSvg}
            </svg>
          `;
        }
      }

      // --- CARD 2: Top Violator Profile ---
      const topStdEl = document.getElementById('v-widget-top-student-ring');
      if (topStdEl) {
        const stdStats = new Map();
        for (const v of dateViolations) {
          if (!stdStats.has(v.studentId)) {
            const s = store.getStudent(v.studentId);
            stdStats.set(v.studentId, {
              id: v.studentId,
              name: v.studentName || s?.name || 'Student',
              cls: v.classSection || s?.classSection || '',
              pts: 0,
              list: []
            });
          }
          const st = stdStats.get(v.studentId);
          st.pts += (SEVERITY_CONFIG[v.severity] || SEVERITY_CONFIG.Medium).points;
          st.list.push(v);
        }
        const topStd = Array.from(stdStats.values())
          .sort((a, b) => b.pts - a.pts || b.list.length - a.list.length || a.name.localeCompare(b.name))[0];

        if (!topStd) {
          topStdEl.innerHTML = `<div style="text-align:center;font-size:0.78rem;color:var(--v-text-muted);padding:1.4rem 0;">No student violations in selection</div>`;
        } else {
          const typeCounts = new Map();
          for (const v of topStd.list) {
            const sev = v.severity || 'Medium';
            typeCounts.set(sev, (typeCounts.get(sev) || 0) + 1);
          }
          const sevColorMap = { Ultra: '#790719', Extreme: '#D71935', High: '#EA580C', Medium: '#D88A18', Low: '#15966A' };
          const segments = Array.from(typeCounts.entries())
            .sort((a, b) => b[1] - a[1])
            .map(([label, value]) => ({ label, value, color: sevColorMap[label] || '#D71935' }));
          const pct = Math.min(100, Math.round(topStd.pts));
          const nameParts = topStd.name.trim().split(/\s+/);
          const initials = (nameParts.length > 1 ? nameParts[0][0] + nameParts[nameParts.length - 1][0] : nameParts[0].slice(0, 2)).toUpperCase();
          const legendHtml = segments.map(s => `
            <div class="v-legend-item">
              <span class="v-legend-left"><span class="v-legend-dot" style="background:${s.color};"></span><span class="v-legend-name">${escapeHtml(s.label)}</span></span>
              <span class="v-legend-num">${s.value}</span>
            </div>
          `).join('');
          topStdEl.innerHTML = `
            <div style="cursor:pointer;" onclick="window.appController.openStudentProfile('${topStd.id}', true)" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();window.appController.openStudentProfile('${topStd.id}', true);}" title="Open ${escapeHtml(topStd.name)}'s disciplinary dossier">
              <div class="v-top-student-hero">
                <div class="v-top-std-avatar-wrap">
                  <span>${escapeHtml(initials)}</span>
                  <span class="v-top-std-star" aria-hidden="true">★</span>
                </div>
                ${this.buildDonutSvg(segments, `${pct}%`, 'Score')}
              </div>
              <div class="v-top-std-meta">
                <div class="v-top-std-name">${escapeHtml(topStd.name)}</div>
                <div class="v-top-std-cls">Class ${escapeHtml(topStd.cls || '-')} · ${topStd.list.length} Violation${topStd.list.length !== 1 ? 's' : ''}</div>
              </div>
              <div class="v-legend-list">${legendHtml}</div>
            </div>
          `;
        }
      }

      // --- CARD 3A: Quick Insights Grid ---
      const insightsEl = document.getElementById('v-widget-insights');
      if (insightsEl) {
        const totalCount = dateViolations.length;
        const criticalCount = dateViolations.filter(v => v.severity === 'Ultra' || v.severity === 'Extreme').length;
        const studentCounts = new Map();
        const classCounts = new Map();
        for (const v of dateViolations) {
          if (v.studentId) studentCounts.set(v.studentId, (studentCounts.get(v.studentId) || 0) + 1);
          const cls = v.classSection || store.getStudent(v.studentId)?.classSection;
          if (cls) classCounts.set(cls, (classCounts.get(cls) || 0) + 1);
        }
        const uniqueStudents = studentCounts.size;
        const repeatOffenders = Array.from(studentCounts.values()).filter(c => c >= 2).length;
        const topClass = Array.from(classCounts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || (totalCount > 0 ? '-' : 'None');
        const tagCounts = new Map();
        for (const v of dateViolations) {
          const tags = (v.details || '').match(/\[([^\]]+)\]/g);
          if (tags && tags.length > 0) {
            for (const t of tags) {
              const clean = t.replace(/[\[\]]/g, '').trim();
              tagCounts.set(clean, (tagCounts.get(clean) || 0) + 1);
            }
          }
        }
        const topTag = Array.from(tagCounts.entries()).sort((a, b) => b[1] - a[1])[0]?.[0] || (totalCount > 0 ? 'General' : 'None');
        insightsEl.innerHTML = `
          <div class="v-insights-grid">
            <div class="v-insight-tile">
              <div class="v-insight-ico" style="background:#FFE4E8;color:#D71935;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></div>
              <div style="min-width:0;">
                <div class="v-insight-val">${criticalCount}</div>
                <div class="v-insight-lbl">Ultra / Extreme</div>
              </div>
            </div>
            <div class="v-insight-tile">
              <div class="v-insight-ico" style="background:#EEF2FF;color:#3478E5;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg></div>
              <div style="min-width:0;">
                <div class="v-insight-val">${uniqueStudents}</div>
                <div class="v-insight-lbl">Flagged</div>
              </div>
            </div>
            <div class="v-insight-tile">
              <div class="v-insight-ico" style="background:#DCFCE7;color:#15966A;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg></div>
              <div style="min-width:0;">
                <div class="v-insight-val">${repeatOffenders}</div>
                <div class="v-insight-lbl">Repeat</div>
              </div>
            </div>
            <div class="v-insight-tile">
              <div class="v-insight-ico" style="background:#FEF3C7;color:#D88A18;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/></svg></div>
              <div style="min-width:0;">
                <div class="v-insight-val" title="${escapeHtml(topClass)}">${escapeHtml(topClass)}</div>
                <div class="v-insight-lbl">Top Class</div>
              </div>
            </div>
          </div>
          <div style="margin-top:8px;padding:7px 10px;border-radius:10px;background:var(--v-blush-soft);border:1px solid var(--v-border);display:flex;align-items:center;justify-content:space-between;font-size:0.74rem;">
            <span style="font-weight:700;color:var(--v-text-muted);">Top Category</span>
            <strong style="color:var(--v-crimson);">${escapeHtml(topTag)}</strong>
          </div>
        `;
      }

      // --- CARD 3B: Violation Class Ring ---
      const classRingEl = document.getElementById('v-widget-class-ring');
      if (classRingEl) {
        const clsMap = new Map();
        for (const v of dateViolations) {
          const s = store.getStudent(v.studentId);
          const cls = (v.classSection || s?.classSection || 'Other').trim();
          const pts = (SEVERITY_CONFIG[v.severity] || SEVERITY_CONFIG.Medium).points;
          if (!clsMap.has(cls)) clsMap.set(cls, { cls, pts: 0, count: 0 });
          const entry = clsMap.get(cls);
          entry.pts += pts;
          entry.count += 1;
        }
        const clsSorted = Array.from(clsMap.values()).sort((a, b) => b.pts - a.pts || b.count - a.count);
        const palette = ['#D71935', '#D88A18', '#790719', '#3478E5', '#15966A'];
        const topCls = clsSorted[0];
        const totalPtsAll = clsSorted.reduce((sum, c) => sum + c.pts, 0) || 1;
        const segments = clsSorted.slice(0, 5).map((c, idx) => ({
          label: c.cls,
          value: c.pts,
          count: c.count,
          color: palette[idx % palette.length]
        }));
        const topPct = topCls ? Math.round((topCls.pts / totalPtsAll) * 100) : 0;
        const legendHtml = segments.slice(0, 4).map(s => `
          <div class="v-legend-item">
            <span class="v-legend-left"><span class="v-legend-dot" style="background:${s.color};"></span><span class="v-legend-name">${escapeHtml(s.label)}</span></span>
            <span class="v-legend-num">${s.count} (${Math.round((s.value / totalPtsAll) * 100)}%)</span>
          </div>
        `).join('');
        classRingEl.innerHTML = `
          <div class="v-ring-wrap">
            ${this.buildDonutSvg(segments, topCls ? `${topPct}%` : '0%', topCls ? topCls.cls : 'Clean')}
            <div class="v-legend-list">${legendHtml || '<div style="text-align:center;font-size:0.78rem;color:var(--v-text-muted);">No class violations</div>'}</div>
          </div>
        `;
      }

      // --- CARD 3C: Violation Rank Ring ---
      const rankRingEl = document.getElementById('v-widget-rank-ring');
      if (rankRingEl) {
        const rankOrder = [
          { key: 'Ultra', color: '#790719' },
          { key: 'Extreme', color: '#D71935' },
          { key: 'High', color: '#EA580C' },
          { key: 'Medium', color: '#D88A18' },
          { key: 'Low', color: '#15966A' }
        ];
        const counts = { Ultra: 0, Extreme: 0, High: 0, Medium: 0, Low: 0 };
        for (const v of dateViolations) {
          if (counts[v.severity] !== undefined) counts[v.severity]++;
        }
        const segments = rankOrder.map(r => ({ label: r.key, value: counts[r.key], color: r.color }));
        const topRank = [...segments].sort((a, b) => b.value - a.value)[0];
        const totalV = dateViolations.length;
        const legendHtml = segments.map(s => `
          <div class="v-legend-item">
            <span class="v-legend-left"><span class="v-legend-dot" style="background:${s.color};"></span><span class="v-legend-name">${escapeHtml(s.label)}</span></span>
            <span class="v-legend-num">${s.value}</span>
          </div>
        `).join('');
        rankRingEl.innerHTML = `
          <div class="v-ring-wrap">
            ${this.buildDonutSvg(segments, topRank && totalV > 0 ? topRank.value : 0, topRank && totalV > 0 ? `Most: ${topRank.label}` : 'No Data')}
            <div class="v-legend-list">${legendHtml}</div>
          </div>
        `;
      }
    }

    goToViolationsPage(page) {
      this.violationsPage = page;
      this.renderAllViolationsTable();
    }

    // --- Master Records Table & Student Profiles ---
    openRecordsModal() {
      this.recordsPage = 1;
      this.renderMasterTable();
      this.showView('records');
    }

    renderMasterTable() {
      const tbody = document.getElementById('master-records-table-body');
      const paginationEl = document.getElementById('master-records-pagination');
      if (!tbody) return;

      const students = store.getStudents();
      let filtered = [];

      for (let i = 0; i < students.length; i++) {
        const s = students[i];
        if (this.masterClassFilter !== 'all' && s.classSection !== this.masterClassFilter) continue;
        if (this.masterSearchTerm) {
          const q = this.masterSearchTerm;
          const match = s.name.toLowerCase().includes(q) ||
                        s.classSection.toLowerCase().includes(q) ||
                        (s.rollNo && s.rollNo.toLowerCase().includes(q));
          if (!match) continue;
        }

        const metrics = store.getStudentMetrics(s.id);
        filtered.push({ student: s, metrics });
      }

      // Sorting
      if (this.masterSortBy === 'violations-desc') {
        filtered.sort((a, b) => b.metrics.totalViolations - a.metrics.totalViolations || b.metrics.totalPoints - a.metrics.totalPoints);
      } else if (this.masterSortBy === 'violations-asc') {
        filtered.sort((a, b) => a.metrics.totalViolations - b.metrics.totalViolations);
      } else if (this.masterSortBy === 'severity-desc') {
        filtered.sort((a, b) => b.metrics.scorePercentage - a.metrics.scorePercentage);
      } else if (this.masterSortBy === 'name-asc') {
        filtered.sort((a, b) => a.student.name.localeCompare(b.student.name));
      } else if (this.masterSortBy === 'class-asc') {
        filtered.sort((a, b) => a.student.classSection.localeCompare(b.student.classSection));
      }

      const totalItems = filtered.length;
      const totalPages = Math.ceil(totalItems / this.recordsPageSize) || 1;
      if (this.recordsPage > totalPages) this.recordsPage = totalPages;
      if (this.recordsPage < 1) this.recordsPage = 1;

      const startIndex = (this.recordsPage - 1) * this.recordsPageSize;
      const paginated = filtered.slice(startIndex, startIndex + this.recordsPageSize);

      if (paginated.length === 0) {
        tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; padding: 2.5rem; color: var(--text-muted);">No student records found.</td></tr>`;
        if (paginationEl) paginationEl.innerHTML = '';
        return;
      }

      tbody.innerHTML = paginated.map(item => {
        const s = item.student;
        const r = item.metrics;
        return `
          <tr onclick="window.appController.openStudentProfile('${s.id}')">
            <td>
              <div style="font-weight: 600; color: var(--text-primary);">${escapeHtml(s.name)}</div>
              <div style="font-size: 0.78rem; color: var(--text-muted);">${escapeHtml(s.guardianPhone || 'No Phone')}</div>
            </td>
            <td>
              <span class="role-badge role-badge-member">${escapeHtml(s.classSection)}</span>
              ${s.rollNo ? `<span style="font-size: 0.76rem; color: var(--text-muted); margin-left: 4px;">#${escapeHtml(s.rollNo)}</span>` : ''}
            </td>
            <td>
              <span class="violation-count-pill">${r.totalViolations}</span>
            </td>
            <td style="font-size: 0.82rem; color: var(--text-muted); white-space: nowrap;">
              ${r.lastViolationDate ? getRelativeDate(r.lastViolationDate) : '<span style="color:#10B981;">Clean</span>'}
            </td>
            <td style="min-width: 140px;">
              ${renderSeverityMeter(r.scorePercentage, r.barColor, r.status, r.statusClass)}
            </td>
            <td style="text-align: right;" onclick="event.stopPropagation();">
              <button class="btn btn-secondary btn-sm" onclick="window.appController.openStudentProfile('${s.id}')" title="View Full Profile">Profile</button>
            </td>
          </tr>
        `;
      }).join('');

      if (paginationEl) {
        paginationEl.innerHTML = `
          <div style="font-size: 0.82rem; color: var(--text-muted);">
            Showing <strong>${startIndex + 1}</strong> - <strong>${Math.min(startIndex + this.recordsPageSize, totalItems)}</strong> of <strong>${totalItems}</strong>
          </div>
          <div style="display: flex; gap: 0.5rem; align-items: center;">
            <button class="btn btn-secondary btn-sm" ${this.recordsPage <= 1 ? 'disabled' : ''} onclick="window.appController.changeRecordsPage(${this.recordsPage - 1})">&larr; Prev</button>
            <span style="font-size: 0.82rem; font-weight: 600;">Page ${this.recordsPage} of ${totalPages}</span>
            <button class="btn btn-secondary btn-sm" ${this.recordsPage >= totalPages ? 'disabled' : ''} onclick="window.appController.changeRecordsPage(${this.recordsPage + 1})">Next &rarr;</button>
          </div>
        `;
      }
    }

    changeRecordsPage(newPage) {
      this.recordsPage = newPage;
      this.renderMasterTable();
    }

    openStudentProfile(studentId, useDateFilter = false) {
      this.currentProfileStudentId = studentId;
      this.renderStudentProfile(studentId, useDateFilter);
      openModal('student-profile-modal');
    }

    renderStudentProfile(studentId, useDateFilter = false) {
      const student = store.getStudent(studentId);
      if (!student) return;

      const allViolations = store.getStudentViolations(studentId);
      const violations = useDateFilter
        ? this.filterViolationsByDate(allViolations, this.violationsDateFilter, this.violationsDateFrom, this.violationsDateTo)
        : allViolations;
      let totalPts = 0;
      for (let i = 0; i < violations.length; i++) {
        totalPts += (SEVERITY_CONFIG[violations[i].severity] || SEVERITY_CONFIG.Medium).points;
      }
      const scorePct = Math.min(100, Math.round(totalPts));
      const lvl = this.getLevelFromScore(scorePct);
      const metrics = useDateFilter
        ? { totalViolations: violations.length, scorePercentage: scorePct, status: lvl.status, statusClass: lvl.status === 'Safe' ? 'sev-safe' : `sev-${lvl.status.toLowerCase()}-badge`, barColor: lvl.color }
        : store.getStudentMetrics(studentId);
      const user = window.authManager.getCurrentUser();

      document.getElementById('profile-student-name').textContent = student.name;
      document.getElementById('profile-student-meta').textContent = `Class: ${student.classSection} · Roll: ${student.rollNo || 'N/A'} · Guardian: ${student.guardianPhone || 'N/A'}`;
      document.getElementById('profile-total-violations').textContent = metrics.totalViolations;
      document.getElementById('profile-score-percent').textContent = `${metrics.scorePercentage}%`;

      const meterFill = document.getElementById('profile-meter-fill');
      if (meterFill) {
        meterFill.style.transform = `scaleX(${(metrics.scorePercentage / 100).toFixed(3)})`;
        meterFill.style.backgroundColor = metrics.barColor;
      }

      const statusBadge = document.getElementById('profile-status-badge');
      if (statusBadge) {
        statusBadge.textContent = metrics.status;
        statusBadge.className = `meter-status-pill ${metrics.statusClass}`;
      }

      // Chronological History List (tap any violation to view full details)
      const historyList = document.getElementById('profile-violations-history');
      if (historyList) {
        if (violations.length === 0) {
          historyList.innerHTML = `<p style="padding: 1.5rem; text-align: center; color: var(--text-muted); font-style: italic;">No recorded infractions in this period.</p>`;
        } else {
          historyList.innerHTML = violations.map(v => {
            const canDelete = user.role === 'Admin';
            return `
              <div class="violation-clickable-card" onclick="window.appController.openViolationDetail('${v.id}')" style="background: var(--bg-surface-alt); border: 1px solid var(--border-color); border-radius: var(--radius-control); padding: 0.85rem 1rem; margin-bottom: 0.65rem;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.35rem;">
                  <div style="display: flex; align-items: center; gap: 0.45rem;">
                    <span class="meter-status-pill sev-${v.severity.toLowerCase()}-badge">${v.severity}</span>
                    <span style="font-size: 0.8rem; color: var(--text-muted);">${formatDateTime(v.timestamp)}</span>
                  </div>
                  ${canDelete ? `<button type="button" onclick="event.stopPropagation(); window.appController.handleDeleteViolation('${v.id}')" title="Admin delete violation" style="color: #EF4444; font-size: 1.1rem; line-height: 1;">&times;</button>` : ''}
                </div>
                <div style="font-size: 0.88rem; color: var(--text-primary); line-height: 1.45; overflow-wrap: anywhere;" dir="auto">${escapeHtml(v.details)}</div>
                <div style="font-size: 0.76rem; color: var(--text-muted); margin-top: 0.35rem;">Recorded by: ${escapeHtml(v.memberName)} (${v.memberRole}) · Tap for full details</div>
              </div>
            `;
          }).join('');
        }
      }

      // Printable Dossier layout for window.print()
      const printReportEl = document.getElementById('printable-student-report');
      if (printReportEl) {
        printReportEl.innerHTML = `
          <div class="print-header">
            <h2>HADI EDUCATION SYSTEM (HES)</h2>
            <p>Confidential Disciplinary Record & Behavioral Assessment</p>
            <h3 style="margin-top: 10px; text-decoration: underline;">OFFICIAL STUDENT DISCIPLINARY DOSSIER</h3>
            <p style="font-size: 0.85rem; color: #555;">Generated Automatically on ${new Date().toLocaleDateString('en-US', { dateStyle: 'full' })} at ${new Date().toLocaleTimeString('en-US')}</p>
          </div>

          <div style="display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 0.95rem; border-bottom: 1px solid #ccc; padding-bottom: 10px;">
            <div>
              <p><strong>Student Name:</strong> ${escapeHtml(student.name)}</p>
              <p><strong>Class & Section:</strong> ${escapeHtml(student.classSection)}</p>
              <p><strong>Roll Number:</strong> ${escapeHtml(student.rollNo || 'N/A')}</p>
            </div>
            <div>
              <p><strong>Guardian Phone:</strong> ${escapeHtml(student.guardianPhone || 'N/A')}</p>
              <p><strong>Total Recorded Infractions:</strong> ${metrics.totalViolations}</p>
              <p><strong>Disciplinary Rating:</strong> <span style="font-weight: bold; color: ${metrics.barColor};">${metrics.status} (${metrics.scorePercentage}%)</span></p>
            </div>
          </div>

          <h4 style="margin-bottom: 8px;">RECORDED INFRACTIONS CHRONOLOGY</h4>
          ${violations.length === 0 ? '<p>No disciplinary infractions on record. Clean conduct.</p>' : violations.map(v => `
            <div style="margin-bottom: 12px; border-bottom: 1px dotted #ccc; padding-bottom: 8px;">
              <div><strong>[${v.severity}]</strong> ${formatDateTime(v.timestamp)} — Recorded by ${escapeHtml(v.memberName)} (${v.memberRole})</div>
              <div style="margin-top: 4px;" dir="auto">${escapeHtml(v.details)}</div>
            </div>
          `).join('')}
        `;
      }
    }

    openViolationDetail(violationId) {
      const v = store.getViolations().find(item => item.id === violationId);
      if (!v) return;
      const s = store.getStudent(v.studentId);
      const conf = SEVERITY_CONFIG[v.severity] || SEVERITY_CONFIG.Medium;
      const user = window.authManager.getCurrentUser();
      const canDelete = user && user.role === 'Admin';
      const body = document.getElementById('violation-detail-body');
      if (body) {
        body.innerHTML = `
          <div style="display: grid; gap: 12px;">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; padding-bottom: 10px; border-bottom: 1px solid var(--border-color);">
              <span class="meter-status-pill sev-${v.severity.toLowerCase()}-badge" style="font-size: 0.84rem; padding: 4px 12px;">${escapeHtml(v.severity)} (+${conf.points} pts)</span>
              <span style="font-size: 0.84rem; color: var(--text-muted); font-weight: 600;">${formatDateTime(v.timestamp)}</span>
            </div>
            <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; font-size: 0.88rem;">
              <div><strong>Student:</strong><br>${escapeHtml(v.studentName || s?.name || 'Unknown')}</div>
              <div><strong>Father Name:</strong><br>${escapeHtml(s?.fatherName || 'N/A')}</div>
              <div><strong>Class:</strong><br>${escapeHtml(v.classSection || s?.classSection || 'N/A')}</div>
              <div><strong>Roll No / Phone:</strong><br>${escapeHtml(s?.rollNo || 'N/A')} · ${escapeHtml(s?.guardianPhone || 'N/A')}</div>
            </div>
            <div style="background: var(--bg-surface-alt); border: 1px solid var(--border-color); border-radius: 10px; padding: 12px;">
              <div style="font-size: 0.78rem; font-weight: 700; color: var(--text-muted); margin-bottom: 4px; text-transform: uppercase;">Incident Details</div>
              <div style="font-size: 0.94rem; line-height: 1.5; color: var(--text-primary);" dir="auto">${escapeHtml(v.details)}</div>
            </div>
            <div style="font-size: 0.82rem; color: var(--text-muted);">
              <strong>Logged By:</strong> ${escapeHtml(v.memberName || 'Staff')} (${escapeHtml(v.memberRole || 'Member')})
            </div>
          </div>
        `;
      }
      const dossierBtn = document.getElementById('vd-open-dossier-btn');
      if (dossierBtn) {
        dossierBtn.onclick = () => {
          closeModal('violation-detail-modal');
          this.openStudentProfile(v.studentId, true);
        };
      }
      const delBtn = document.getElementById('vd-delete-btn');
      if (delBtn) {
        delBtn.style.display = canDelete ? 'inline-flex' : 'none';
        delBtn.onclick = canDelete ? () => this.handleDeleteViolation(v.id) : null;
      }
      openModal('violation-detail-modal');
    }

    openCreateReportModal() {
      const students = store.getStudents();
      const classes = [...new Set(students.map(s => (s.classSection || '').trim()).filter(Boolean))].sort();
      const clsSel = document.getElementById('report-class-select');
      const stdSel = document.getElementById('report-student-select');
      if (clsSel) clsSel.innerHTML = classes.map(c => `<option value="${escapeHtml(c)}">Class ${escapeHtml(c)}</option>`).join('');
      if (stdSel) stdSel.innerHTML = students.map(s => `<option value="${s.id}">${escapeHtml(s.name)} (Class ${escapeHtml(s.classSection || '-')})</option>`).join('');

      const rangeSel = document.getElementById('report-date-range');
      if (rangeSel) {
        rangeSel.value = this.violationsDateFilter || 'total';
        const customBox = document.getElementById('report-custom-dates');
        if (customBox) customBox.classList.toggle('active', rangeSel.value === 'custom');
      }
      const fromEl = document.getElementById('report-date-from');
      const toEl = document.getElementById('report-date-to');
      if (fromEl) fromEl.value = this.violationsDateFrom || '';
      if (toEl) toEl.value = this.violationsDateTo || '';

      openModal('create-report-modal');
    }

    generatePDFReport(mode = 'pdf') {
      const scope = document.getElementById('report-scope-select')?.value || 'all';
      const clsVal = document.getElementById('report-class-select')?.value || '';
      const stdId = document.getElementById('report-student-select')?.value || '';
      const range = document.getElementById('report-date-range')?.value || 'total';
      const fromStr = document.getElementById('report-date-from')?.value || '';
      const toStr = document.getElementById('report-date-to')?.value || '';

      const allStudents = store.getStudents();
      const dateViolations = this.filterViolationsByDate(store.getViolations(), range, fromStr, toStr);
      let targetStudents = allStudents;
      let scopeLabel = 'All Students (With Violations)';

      if (scope === 'all') {
        const violatorIds = new Set(dateViolations.map(v => v.studentId));
        targetStudents = allStudents.filter(s => violatorIds.has(s.id));
      } else if (scope === 'class') {
        targetStudents = allStudents.filter(s => (s.classSection || '').trim() === clsVal);
        scopeLabel = `Class ${clsVal}`;
      } else if (scope === 'student') {
        targetStudents = allStudents.filter(s => s.id === stdId);
        scopeLabel = targetStudents[0] ? `${targetStudents[0].name} (Class ${targetStudents[0].classSection})` : 'Student';
      }

      // Sort most violent first
      const computed = targetStudents.map(s => {
        const sv = dateViolations.filter(v => v.studentId === s.id);
        let pts = 0;
        sv.forEach(v => { pts += (SEVERITY_CONFIG[v.severity] || SEVERITY_CONFIG.Medium).points; });
        const pct = Math.min(100, Math.round(pts));
        const lvl = this.getLevelFromScore(pct);
        return { s, sv, pct, lvl };
      }).sort((a, b) => b.pct - a.pct || b.sv.length - a.sv.length);

      const rangeLabels = { total: 'Total (All Time)', '3d': 'Last 3 Days', '1w': 'Last 1 Week', '1m': 'Last 1 Month', custom: `${fromStr || '...'} to ${toStr || '...'}` };
      const rowsHtml = computed.map(({ s, sv, pct, lvl }) => `
        <div style="margin-bottom: 14px; border: 1px solid #CBD5E1; border-radius: 8px; padding: 12px; page-break-inside: avoid;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; margin-bottom: 8px;">
            <strong>${escapeHtml(s.name)} (Class ${escapeHtml(s.classSection || '-')} · Roll ${escapeHtml(s.rollNo || 'N/A')})</strong>
            <span style="font-weight: 700; color: ${lvl.color};">${lvl.status} (${pct}% · ${sv.length} violation${sv.length !== 1 ? 's' : ''})</span>
          </div>
          ${sv.length === 0 ? '<p style="font-size: 0.85rem; color: #64748B; margin: 0;">No violations in selected period.</p>' : sv.map(v => `
            <div style="font-size: 0.85rem; margin-bottom: 6px; line-height: 1.45;">
              <strong style="color: ${(SEVERITY_CONFIG[v.severity] || {}).color || '#0F172A'};">[${escapeHtml(v.severity)}]</strong> ${formatDateTime(v.timestamp)} — ${escapeHtml(v.details)} <em style="color: #64748B;">(Logged by ${escapeHtml(v.memberName || 'Staff')})</em>
            </div>
          `).join('')}
        </div>
      `).join('');

      const reportHtml = `
        <div class="print-header" style="text-align: center; border-bottom: 2px solid #0F172A; padding-bottom: 12px; margin-bottom: 16px;">
          <h2 style="margin: 0 0 4px 0; font-size: 1.35rem;">HADI EDUCATION SYSTEM (HES)</h2>
          <p style="margin: 0 0 4px 0; font-size: 0.92rem; font-weight: 600;">Disciplinary Violations Report · Scope: ${escapeHtml(scopeLabel)} · Period: ${escapeHtml(rangeLabels[range] || 'Total')}</p>
          <p style="margin: 0; font-size: 0.8rem; color: #555;">Generated on ${new Date().toLocaleString('en-US')}</p>
        </div>
        ${rowsHtml || '<p style="text-align: center; color: #64748B; padding: 1.5rem 0;">No matching violation records found for the selected scope and period.</p>'}
      `;

      const printEl = document.getElementById('printable-student-report');
      if (printEl) printEl.innerHTML = reportHtml;

      const previewBody = document.getElementById('report-preview-body');
      if (previewBody) previewBody.innerHTML = reportHtml;

      const safeScope = scopeLabel.replace(/[^a-z0-9]+/gi, '_').replace(/^_|_$/g, '');
      this.lastReportFilename = `HES_Disciplinary_Report_${safeScope || 'Report'}.pdf`;

      closeModal('create-report-modal');
      openModal('report-preview-modal');

      if (mode === 'pdf') {
        this.downloadCurrentReportPDF();
      }
    }

    downloadCurrentReportPDF() {
      const previewEl = document.getElementById('report-preview-body');
      const filename = this.lastReportFilename || 'HES_Disciplinary_Report.pdf';
      if (typeof window.html2pdf === 'function' && previewEl) {
        showToast('Generating PDF file...', 'info');
        const opt = {
          margin: [10, 10, 10, 10],
          filename,
          image: { type: 'jpeg', quality: 0.96 },
          html2canvas: { scale: 2, useCORS: true },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        window.html2pdf().set(opt).from(previewEl).save().then(() => {
          showToast(`Saved ${filename}`, 'success');
        }).catch(() => {
          window.print();
        });
      } else {
        window.print();
      }
    }

    handleDeleteViolation(violationId) {
      const v = store.getViolations().find(item => item.id === violationId);
      const label = v ? `the ${v.severity} violation for ${v.studentName || 'this student'} (${formatDateTime(v.timestamp)})` : 'this violation';
      showConfirmModal('Delete Violation Record', `Are you sure you want to permanently delete ${label}?`, 'Delete', () => {
        try {
          store.deleteViolation(violationId);
          closeModal('violation-detail-modal');
          showToast('Violation record deleted', 'success');
          this.renderAll();
        } catch (err) {
          showToast(err.message || 'Failed to delete violation record', 'error');
        }
      });
    }

    handleAddStudentSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('new-std-name').value;
      const fatherName = document.getElementById('new-std-father')?.value || '';
      const classSection = document.getElementById('new-std-class').value;
      const rollNo = document.getElementById('new-std-roll').value;
      const guardianPhone = document.getElementById('new-std-phone').value;
      const notes = document.getElementById('new-std-notes').value;

      if (!name.trim() || !classSection.trim()) {
        showToast('Please enter full name and class/section', 'error');
        return;
      }

      const newStudent = store.addStudent({ name, fatherName, classSection, rollNo, guardianPhone, notes });
      document.getElementById('add-student-form').reset();
      closeModal('add-student-modal');
      this.populateStudentSelectDropdowns();

      // If this was an inline student addition during Add Violation, auto-select and restore draft!
      if (this.addViolationDraft) {
        const sNameInput = document.getElementById('v-student-name');
        if (sNameInput) sNameInput.value = newStudent.name;
        const sFatherInput = document.getElementById('v-father-name');
        if (sFatherInput) sFatherInput.value = newStudent.fatherName || '';
        const sPhoneInput = document.getElementById('v-parent-phone');
        if (sPhoneInput) sPhoneInput.value = newStudent.guardianPhone || '';
        this.setClassValue(newStudent.classSection || '');
        const stdId = document.getElementById('v-student-id');
        if (stdId) stdId.value = newStudent.id;
        const sel = document.getElementById('v-student-select');
        if (sel) sel.value = newStudent.id;

        if (this.addViolationDraft.details) {
          document.getElementById('violation-details-input').value = this.addViolationDraft.details;
        }
        if (this.addViolationDraft.severity) {
          this.selectSeverity(this.addViolationDraft.severity);
        }
        this.addViolationDraft = null;
        showToast(`Student ${newStudent.name} created and selected! Continuing draft.`, 'success');
        openModal('add-violation-modal');
      } else {
        showToast(`Student profile created: ${newStudent.name}`, 'success');
      }

      this.renderAll();
    }

    handleEditStudentSubmit(e) {
      e.preventDefault();
      const id = document.getElementById('edit-std-id').value;
      const name = document.getElementById('edit-std-name').value;
      const fatherName = document.getElementById('edit-std-father')?.value || '';
      const classSection = document.getElementById('edit-std-class').value;
      const rollNo = document.getElementById('edit-std-roll').value;
      const guardianPhone = document.getElementById('edit-std-phone').value;
      const notes = document.getElementById('edit-std-notes').value;

      store.updateStudent(id, { name, fatherName, classSection, rollNo, guardianPhone, notes });
      showToast('Student profile updated', 'success');
      closeModal('edit-student-modal');
      this.renderAll();
    }

    // --- Global Search Dropdown ---
    handleGlobalSearch(query) {
      const dropdown = document.getElementById('search-results-dropdown');
      const clearBtn = document.getElementById('search-clear-btn');
      if (!dropdown) return;

      const q = query.trim().toLowerCase();
      if (!q) {
        dropdown.classList.remove('active');
        if (clearBtn) clearBtn.style.display = 'none';
        return;
      }

      if (clearBtn) clearBtn.style.display = 'flex';

      const students = store.getStudents();
      const issues = store.getIssues();

      const matchedStudents = students.filter(s =>
        s.name.toLowerCase().includes(q) ||
        s.classSection.toLowerCase().includes(q) ||
        (s.rollNo && s.rollNo.toLowerCase().includes(q))
      ).slice(0, 4);

      const matchedIssues = issues.filter(i =>
        i.title.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.category.toLowerCase().includes(q)
      ).slice(0, 4);

      if (matchedStudents.length === 0 && matchedIssues.length === 0) {
        dropdown.innerHTML = `<div style="padding: 1rem; text-align: center; color: var(--text-muted); font-size: 0.85rem;">No students or issues matching "${escapeHtml(q)}"</div>`;
        dropdown.classList.add('active');
        return;
      }

      let html = '';
      if (matchedStudents.length > 0) {
        html += `<div class="search-group-header">Students (${matchedStudents.length})</div>`;
        html += matchedStudents.map(s => `
          <div class="search-item" onclick="window.appController.openStudentProfile('${s.id}'); document.getElementById('search-results-dropdown').classList.remove('active');">
            <div class="search-item-info">
              <h4>${escapeHtml(s.name)}</h4>
              <p>Class: ${escapeHtml(s.classSection)} ${s.rollNo ? '| Roll: ' + escapeHtml(s.rollNo) : ''}</p>
            </div>
            <button class="btn btn-secondary btn-sm">Profile</button>
          </div>
        `).join('');
      }

      if (matchedIssues.length > 0) {
        html += `<div class="search-group-header">Institute Issues (${matchedIssues.length})</div>`;
        html += matchedIssues.map(i => `
          <div class="search-item" onclick="window.appController.openIssueDetail('${i.id}'); document.getElementById('search-results-dropdown').classList.remove('active');">
            <div class="search-item-info">
              <h4>${escapeHtml(i.title)}</h4>
              <p>${escapeHtml(i.category)} · <span style="font-weight: 600; color: ${i.status === 'solved' ? '#16A34A' : '#DC2626'};">${i.status === 'solved' ? 'Solved' : 'Unsolved'}</span></p>
            </div>
            <button class="btn btn-secondary btn-sm">View</button>
          </div>
        `).join('');
      }

      dropdown.innerHTML = html;
      dropdown.classList.add('active');
    }

    // --- Staff Management ---
    renderStaffList() {
      const container = document.getElementById('staff-members-list');
      if (!container) return;

      const users = window.authManager.getUsers();
      const currentUser = window.authManager.getCurrentUser();
      const isAdmin = window.authManager.isAdmin();

      container.innerHTML = users.map(u => {
        const isCurrent = u.id === currentUser.id;
        const initials = u.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();
        return `
          <div style="background: var(--bg-surface); border: 1px solid ${isCurrent ? 'var(--brand-primary)' : 'var(--border-color)'}; border-radius: var(--radius-control); padding: 0.75rem 1rem; margin-bottom: 0.5rem; display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <div class="member-avatar ${u.role === 'Admin' ? 'admin-avatar' : ''}">${initials}</div>
              <div>
                <div style="font-weight: 600; font-size: 0.9rem; color: var(--text-primary);">${escapeHtml(u.name)} ${isCurrent ? '<span style="color: var(--brand-primary); font-size: 0.75rem;">(Active)</span>' : ''}</div>
                <div style="font-size: 0.76rem; color: var(--text-muted);">${escapeHtml(u.designation || u.role)} · @${escapeHtml(u.username)}</div>
              </div>
            </div>
            <div style="display: flex; gap: 0.4rem; align-items: center;">
              ${!isCurrent ? `<button class="btn btn-secondary btn-sm" onclick="window.authManager.switchUser('${u.id}'); window.appController.initAuthUI(); showToast('Switched user to ${escapeHtml(u.name)}', 'success');">Switch</button>` : ''}
              ${isAdmin && !isCurrent ? `<button class="btn btn-sm" style="color: #EF4444;" onclick="window.authManager.deleteMember('${u.id}'); window.appController.renderStaffList(); showToast('Staff member removed', 'success');" title="Remove staff account">&times;</button>` : ''}
            </div>
          </div>
        `;
      }).join('');
    }

    handleRegisterMemberSubmit(e) {
      e.preventDefault();
      const name = document.getElementById('new-member-name').value;
      const username = document.getElementById('new-member-username').value;
      const password = document.getElementById('new-member-password').value;
      const role = document.getElementById('new-member-role').value;
      const designation = document.getElementById('new-member-designation').value;

      const res = window.authManager.registerMember({ name, username, password, role, designation });
      if (res.success) {
        showToast(`Staff member registered: ${res.user.name}`, 'success');
        document.getElementById('new-member-form').reset();
        this.renderStaffList();
      } else {
        showToast(res.message, 'error');
      }
    }

    // --- CSV & JSON Exports ---
    exportMasterToCSV() {
      const students = store.getStudents();
      const headers = ['Student ID', 'Name', 'Class', 'Roll No', 'Guardian Phone', 'Total Violations', 'Disciplinary Status', 'Score %', 'Last Violation Date'];
      const rows = students.map(s => {
        const m = store.getStudentMetrics(s.id);
        return [s.id, s.name, s.classSection, s.rollNo, s.guardianPhone, m.totalViolations, m.status, m.scorePercentage + '%', m.lastViolationDate ? formatDateTime(m.lastViolationDate) : 'Clean'];
      });
      downloadCSV('Hadi_Master_Discipline_Sheet.csv', headers, rows);
      showToast('Master sheet exported to CSV', 'success');
    }

    exportViolationsToCSV() {
      const violations = store.getViolations();
      const headers = ['Violation ID', 'Student Name', 'Class', 'Severity', 'Details', 'Recorded By', 'Timestamp'];
      const rows = violations.map(v => [v.id, v.studentName, v.classSection, v.severity, v.details, v.memberName, formatDateTime(v.timestamp)]);
      downloadCSV('Hadi_Violations_Log.csv', headers, rows);
      showToast('Violations log exported to CSV', 'success');
    }

    exportIssuesToCSV() {
      const issues = store.getIssues();
      const headers = ['Issue ID', 'Title', 'Description', 'Priority', 'Category', 'Status', 'Creator', 'Created At', 'Total Efforts', 'Solved By', 'Solved At'];
      const rows = issues.map(i => [
        i.id,
        i.title,
        i.description,
        i.priority,
        i.category,
        i.status,
        i.creatorName,
        formatDateTime(i.createdAt),
        i.efforts?.length || 0,
        i.solvedByName || '',
        i.solvedAt ? formatDateTime(i.solvedAt) : ''
      ]);
      downloadCSV('Hadi_Collaborative_Issues.csv', headers, rows);
      showToast('Issues and efforts exported to CSV', 'success');
    }

    downloadJSONBackup() {
      const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(store.data, null, 2));
      const a = document.createElement('a');
      a.setAttribute('href', dataStr);
      a.setAttribute('download', `Hadi_Discipline_Backup_${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Full JSON backup downloaded', 'success');
    }

    handleJSONRestore(e) {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          if (parsed && Array.isArray(parsed.students)) {
            store.data = parsed;
            store.rebuildIndices();
            store.save('Restored full backup from JSON');
            showToast('Backup restored successfully!', 'success');
            closeModal('settings-modal');
            this.renderAll();
          } else {
            showToast('Invalid backup file format', 'error');
          }
        } catch (err) {
          showToast('Failed to parse JSON file', 'error');
        }
      };
      reader.readAsText(file);
    }

    handleCSVImport(e) {
      const file = e.target.files?.[0];
      if (!file) return;

      const reader = new FileReader();
      reader.onload = (ev) => {
        const text = ev.target.result;
        const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
        if (lines.length < 2) {
          showToast('CSV file is empty or missing headers', 'error');
          return;
        }

        let imported = 0;
        for (let i = 1; i < lines.length; i++) {
          const parts = lines[i].split(',').map(p => p.replace(/^"|"$/g, '').trim());
          if (parts[0]) {
            store.addStudent({
              name: parts[0],
              classSection: parts[1] || 'General',
              rollNo: parts[2] || '',
              guardianPhone: parts[3] || ''
            });
            imported++;
          }
        }

        showToast(`Imported ${imported} students from CSV`, 'success');
        closeModal('settings-modal');
        this.renderAll();
      };
      reader.readAsText(file);
    }
  }

  function downloadCSV(filename, headers, rows) {
    const csvContent = [headers.map(h => `"${h}"`).join(',')].concat(
      rows.map(row => row.map(val => `"${String(val || '').replace(/"/g, '""')}"`).join(','))
    ).join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', filename);
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  // Global Exposure
  window.store = store;
  window.openModal = openModal;
  window.closeModal = closeModal;
  window.showToast = showToast;

  document.addEventListener('DOMContentLoaded', () => {
    window.appController = new AppController();
  });
})();
