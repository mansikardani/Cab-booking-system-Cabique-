import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateInvoicePDF = (booking) => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header bar
  doc.setFillColor(93, 190, 58); // #5DBE3A
  doc.rect(0, 0, pageWidth, 30, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('Cabique CABS', 14, 20);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Booking Invoice', pageWidth - 14, 20, { align: 'right' });

  // Booking ID & date
  doc.setTextColor(26, 26, 26);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 14, 45);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(74, 74, 74);
  doc.text(`Booking ID: #${booking._id || 'N/A'}`, 14, 53);
  doc.text(`Date: ${new Date(booking.createdAt || Date.now()).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'long', year: 'numeric'
  })}`, 14, 60);
  doc.text(`Payment ID: ${booking.paymentId || booking.paymentId || 'N/A'}`, 14, 67);

  // Passenger details
  const user = booking.uid || booking.user || {};
  const ride = booking.rideid || booking.ride || {};
  const vendor = ride.vendorId || ride.vendor || {};
  const vehicle = ride.carId || ride.vehicle || {};

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(26, 26, 26);
  doc.text('PASSENGER', 14, 82);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(74, 74, 74);
  doc.setFontSize(9);
  doc.text(`${user.firstName || ''} ${user.lastName || ''}`.trim() || 'N/A', 14, 90);
  doc.text(`${user.email || 'N/A'}`, 14, 97);
  doc.text(`${user.phno || 'N/A'}`, 14, 104);

  // Vendor details
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(26, 26, 26);
  doc.text('DRIVER', pageWidth / 2, 82);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(74, 74, 74);
  doc.setFontSize(9);
  doc.text(`${vendor.firstName || ''} ${vendor.lastName || ''}`.trim() || 'N/A', pageWidth / 2, 90);
  doc.text(`${vehicle.vehicleBrand || ''} ${vehicle.vehicleModel || ''}`.trim() || 'N/A', pageWidth / 2, 97);
  doc.text(`Reg: ${vehicle.vehicleNumber || 'N/A'}`, pageWidth / 2, 104);

  // Divider
  doc.setDrawColor(232, 232, 232);
  doc.line(14, 112, pageWidth - 14, 112);

  // Ride details table
  autoTable(doc, {
    startY: 118,
    head: [['Detail', 'Info']],
    body: [
      ['Pickup', ride.pickupLocation || '—'],
      ['Drop', ride.dropLocation || '—'],
      ['Date', ride.date || '—'],
      ['Time', ride.time || '—'],
      ['Seats Booked', '1'],
      ['Ride Status', ride.rideStatus || 'Active'],
      ['Payment Status', booking.paymentStatus || 'Paid'],
    ],
    headStyles: {
      fillColor: [93, 190, 58],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 9
    },
    bodyStyles: { fontSize: 9, textColor: [74, 74, 74] },
    alternateRowStyles: { fillColor: [248, 248, 246] },
    margin: { left: 14, right: 14 }
  });

  // Amount
  const finalY = doc.lastAutoTable.finalY + 10;
  doc.setFillColor(240, 249, 235);
  doc.rect(14, finalY, pageWidth - 28, 20, 'F');
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(26, 26, 26);
  doc.text('Total Amount Paid', 20, finalY + 13);
  doc.setTextColor(93, 190, 58);
  doc.text(`Rs.${ride.price || '—'}`, pageWidth - 14, finalY + 13, { align: 'right' });

  // Footer
  doc.setFontSize(8);
  doc.setTextColor(138, 138, 138);
  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for choosing Cabique Cabs. Safe travels!', pageWidth / 2,
    doc.internal.pageSize.getHeight() - 10, { align: 'center' });

  doc.save(`AurevidCabs_Invoice_${booking._id || 'booking'}.pdf`);
};
