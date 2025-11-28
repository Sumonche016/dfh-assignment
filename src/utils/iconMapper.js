/**
 * Icon mapping utility for transaction icons
 */
import fileStorageIcon from "../assets/icons/file-storage.png";
import flightsIcon from "../assets/icons/flights.svg";
import megaphoneIcon from "../assets/icons/megaphone.png";

export const TRANSACTION_ICONS = {
  "file-storage": fileStorageIcon,
  flights: flightsIcon,
  megaphone: megaphoneIcon,
};

export const getTransactionIcon = (iconType) => {
  return TRANSACTION_ICONS[iconType] || null;
};
