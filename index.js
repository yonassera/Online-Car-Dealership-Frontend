// Popups
const overlay = document.querySelector(".overlay");
const popup = document.querySelector(".popup");

const detail = document.querySelector(".detail");
const success = document.querySelector(".success");

const pageLink = document.querySelector(".page-link");
const userPageLink = document.querySelector(".user");
const adminPageLink = document.querySelector(".admin");

const userInfo = document.querySelector(".user-info");
const delConfirmPanel = document.querySelector(".del-confirmation");
const approveConfirm = document.querySelector(".approve-confirmation");
const rejectConfirm = document.querySelector(".reject-confirmation");
const banUserConfirm = document.querySelector(".ban-confirmation");
const unbanUserConfirm = document.querySelector(".unban-confirmation");

const editCarPanel = document.querySelector(".edit-car-cont");

// Buttons
const cancel = document.querySelectorAll(".cancel");

const buy = document.querySelector(".buy");
const tile = document.querySelectorAll(".tile-home");

const tooglePage = document.querySelector(".page-link-btn");

const toggleEditCar = document.querySelectorAll(".edit-car");
const toggleDelCar = document.querySelectorAll(".delete-car");

const toggleUserInfo = document.querySelectorAll(".car-poster");
const toggleApprove = document.querySelectorAll(".approve-car");
const toggleReject = document.querySelectorAll(".reject-car");

const toggleBanUser = document.querySelectorAll(".ban-user");
const toggleUnBanUser = document.querySelectorAll(".unban-user");
const toggleDelUser = document.querySelectorAll(".del-user");

const yesDel = document.querySelector(".del-yes");
const yesApprove = document.querySelector(".approve-yes");
const yesReject = document.querySelector(".reject-yes");
const yesBan = document.querySelector(".ban-yes");
const yesUnban = document.querySelector(".unban-yes");

let activePanel = null;

// Functions

function openOverlay() {
  if (!overlay.classList.contains("active")) overlay.classList.add("active");
}

function closeOverlay() {
  if (overlay.classList.contains("active")) overlay.classList.remove("active");
}

function closePopup() {
  if (activePanel) activePanel.classList.remove("active");
}

function openDetail() {
  openOverlay();
  closePopup();
  if (!detail.classList.contains("active")) detail.classList.add("active");
  activePanel = detail;
}

function openSuccess() {
  openOverlay();
  closePopup();
  if (!success.classList.contains("active")) success.classList.add("active");
  activePanel = success;
}

function toggleUserPageLink() {
  userPageLink.classList.toggle("active");
}

function toggleAdminPageLink() {
  adminPageLink.classList.toggle("active");
}

function closePageLink() {
  if (userPageLink.classList.contains("active"))
    userPageLink.classList.remove("active");
  if (adminPageLink.classList.contains("active"))
    adminPageLink.classList.remove("active");
}

function openCarEditPanel() {
  openOverlay();
  closePopup();
  if (!editCarPanel.classList.contains("active"))
    editCarPanel.classList.add("active");
  activePanel = editCarPanel;
}

function openDeleteConfirmation() {
  openOverlay();
  closePopup();
  if (!delConfirmPanel.classList.contains("active"))
    delConfirmPanel.classList.add("active");
  activePanel = delConfirmPanel;
}

function openApproveConfirmation() {
  openOverlay();
  closePopup();
  if (!approveConfirm.classList.contains("active"))
    approveConfirm.classList.add("active");
  activePanel = approveConfirm;
}

function openRejectConfirmation() {
  openOverlay();
  closePopup();
  if (!rejectConfirm.classList.contains("active"))
    rejectConfirm.classList.add("active");
  activePanel = rejectConfirm;
}

function openUserInfo() {
  openOverlay();
  closePopup();
  if (!userInfo.classList.contains("active")) userInfo.classList.add("active");
  activePanel = userInfo;
}

function openBanUser() {
  openOverlay();
  closePopup();
  if (!banUserConfirm.classList.contains("active"))
    banUserConfirm.classList.add("active");
  activePanel = banUserConfirm;
}

function openUnBanUser() {
  openOverlay();
  closePopup();
  if (!unbanUserConfirm.classList.contains("active"))
    unbanUserConfirm.classList.add("active");
  activePanel = unbanUserConfirm;
}

// Common Event Listeners

document.addEventListener("click", closePageLink);

tooglePage.addEventListener("click", (e) => {
  e.stopPropagation(); //to remove the even listener initiated by document

  //If the user is normal user
  toggleUserPageLink();
  // If the user is admin
  // toggleAdminPageLink();
});
//
