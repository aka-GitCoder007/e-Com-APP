export function validateCheckoutForm(form) {
  const errors = {};

  if (!form.fullName?.trim() || form.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const phoneDigits = (form.phone || '').replace(/\D/g, '');
  if (phoneDigits.length !== 10) {
    errors.phone = 'Please enter a valid 10-digit mobile number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!form.email?.trim() || !emailRegex.test(form.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.address?.trim() || form.address.trim().length < 8) {
    errors.address = 'Please enter your complete delivery address.';
  }

  if (!form.city?.trim()) {
    errors.city = 'City is required.';
  }

  if (!form.state?.trim()) {
    errors.state = 'State is required.';
  }

  const pinDigits = (form.pinCode || '').replace(/\D/g, '');
  if (pinDigits.length !== 6) {
    errors.pinCode = 'Please enter a valid 6-digit PIN code.';
  }

  return errors;
}

export function validateProductForm(form) {
  const errors = {};

  if (!form.name?.trim()) {
    errors.name = 'Product name is required.';
  }

  if (!form.category?.trim()) {
    errors.category = 'Please select a category.';
  }

  const selling = Number(form.sellingPrice);
  const original = Number(form.originalPrice);

  if (!form.sellingPrice || Number.isNaN(selling) || selling <= 0) {
    errors.sellingPrice = 'Enter a valid selling price greater than 0.';
  }

  if (form.originalPrice && (Number.isNaN(original) || original < selling)) {
    errors.originalPrice = 'Original price must be greater than or equal to selling price.';
  }

  if (!form.images || form.images.length === 0) {
    errors.images = 'Please add at least one product image.';
  }

  return errors;
}

export function validateReviewForm({ customerName, rating, comment }) {
  const errors = {};
  if (!customerName?.trim()) {
    errors.customerName = 'Please enter your name.';
  }
  if (!rating || rating < 1 || rating > 5) {
    errors.rating = 'Please select a star rating.';
  }
  if (!comment?.trim() || comment.trim().length < 5) {
    errors.comment = 'Please write at least a few words about the product.';
  }
  return errors;
}

