import { useState, useRef, useEffect } from "react";
import CreditCardDisplay from "./CreditCardDisplay";
import CardQuickActions from "./CardQuickActions";
import { DRAWER_POSITIONS } from "../constants/drawer";

const CreditCardSection = () => {
  const [drawerPosition, setDrawerPosition] = useState(
    DRAWER_POSITIONS.INITIAL
  );
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startPos, setStartPos] = useState(0);
  const drawerRef = useRef(null);
  const contentRef = useRef(null);

  // Handle touch start
  const handleTouchStart = (e) => {
    // Check if touch is happening within an expanded transaction list
    const target = e.target;
    const isInTransactionList = target.closest(
      '.transaction-list-scroll[data-transaction-expanded="true"]'
    );

    // If touching within expanded transaction list, don't allow drawer dragging
    if (isInTransactionList) {
      return;
    }

    const contentEl = contentRef.current;
    const isAtTop = contentEl && contentEl.scrollTop === 0;

    // Only allow dragging if content is scrolled to top
    if (isAtTop) {
      setIsDragging(true);
      setStartY(e.touches[0].clientY);
      setStartPos(drawerPosition);
    }
  };

  // Handle touch move
  const handleTouchMove = (e) => {
    if (!isDragging) return;

    const currentY = e.touches[0].clientY;
    const deltaY = currentY - startY;
    const viewportHeight = window.innerHeight;
    const deltaVh = (deltaY / viewportHeight) * 100;

    let newPosition = startPos + deltaVh;

    // Constrain between MIN (10vh - fully expanded) and INITIAL (55vh - minimum)
    newPosition = Math.max(
      DRAWER_POSITIONS.MIN,
      Math.min(DRAWER_POSITIONS.INITIAL, newPosition)
    );

    setDrawerPosition(newPosition);
  };

  // Handle touch end
  const handleTouchEnd = () => {
    if (!isDragging) return;

    setIsDragging(false);

    // Snap to positions based on where user released
    if (drawerPosition < DRAWER_POSITIONS.SNAP_THRESHOLDS.FULLY_EXPANDED) {
      setDrawerPosition(DRAWER_POSITIONS.MIN); // Snap to fully expanded
    } else if (drawerPosition < DRAWER_POSITIONS.SNAP_THRESHOLDS.MIDDLE) {
      setDrawerPosition(DRAWER_POSITIONS.MIDDLE); // Snap to middle
    } else {
      setDrawerPosition(DRAWER_POSITIONS.INITIAL); // Snap back to initial position
    }
  };

  // Handle wheel/scroll events anywhere on screen (mobile only)
  const handleWheel = (e) => {
    // Check if scroll is happening within an expanded transaction list
    const target = e.target;
    const isInTransactionList = target.closest(
      '.transaction-list-scroll[data-transaction-expanded="true"]'
    );

    // If scrolling within expanded transaction list, don't move the drawer
    if (isInTransactionList) {
      return;
    }

    const contentEl = contentRef.current;
    const isAtTop = contentEl && contentEl.scrollTop === 0;
    const isScrollingUp = e.deltaY < 0;
    const isScrollingDown = e.deltaY > 0;

    // Drawer is NOT fully expanded - any scroll up will expand it
    if (isScrollingUp && drawerPosition > DRAWER_POSITIONS.MIN) {
      e.preventDefault();
      e.stopPropagation();
      setDrawerPosition(DRAWER_POSITIONS.MIN); // Snap to fully expanded
    }
    // Drawer IS fully expanded and content is at top - scroll down will collapse it
    else if (
      isScrollingDown &&
      drawerPosition === DRAWER_POSITIONS.MIN &&
      isAtTop
    ) {
      e.preventDefault();
      e.stopPropagation();
      setDrawerPosition(DRAWER_POSITIONS.INITIAL); // Snap to default
    }
    // Otherwise, allow normal content scrolling
  };

  useEffect(() => {
    // Attach to window for mobile to catch scrolls anywhere
    const handleWindowWheel = (e) => {
      if (window.innerWidth < 768) {
        // Only on mobile (md breakpoint)
        handleWheel(e);
      }
    };

    window.addEventListener("wheel", handleWindowWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", handleWindowWheel);
    };
  }, [drawerPosition]);

  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden md:flex flex-row gap-6 lg:gap-12 lg:items-end lg:h-[680px]">
        <div className="lg:w-[60%] md:w-full h-full md:px-8 lg:p-0 flex flex-col justify-end">
          <CreditCardDisplay />
          <div className="lg:hidden md:block mt-10">
            <CardQuickActions />
          </div>
        </div>
        <div className="lg:w-[40%] lg:block md:hidden flex flex-col justify-start h-full">
          <CardQuickActions />
        </div>
      </div>

      {/* Mobile Layout with Drawer */}
      <div className="md:hidden relative min-h-[400px] flex justify-center items-center">
        {/* Static Card Display - Background */}
        <div className="w-full">
          <CreditCardDisplay />
        </div>

        {/* Drawer Overlay - CardQuickActions */}
        <div
          ref={drawerRef}
          className="fixed left-0 right-0 bg-white rounded-t-3xl shadow-2xl overflow-hidden"
          style={{
            top: `${drawerPosition}vh`,
            bottom: 0,
            transition: isDragging
              ? "none"
              : "top 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: "0 -4px 20px rgba(0, 0, 0, 0.15)",
            zIndex: 1000,
          }}
        >
          {/* Scrollable Content */}
          <div
            ref={contentRef}
            className="overflow-y-auto h-full pb-24 px-4 "
            style={{ maxHeight: "100%" }}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <CardQuickActions />
          </div>
        </div>
      </div>
    </>
  );
};

export default CreditCardSection;
