// Utility function to format price in Vietnamese Dong
export const formatPrice = (price) => {
    if (typeof price !== 'number') {
        price = parseFloat(price);
    }

    if (isNaN(price)) {
        return '0 ₫';
    }

    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND',
    }).format(price);
};

// Format price without currency symbol
export const formatPriceSimple = (price) => {
    if (typeof price !== 'number') {
        price = parseFloat(price);
    }

    if (isNaN(price)) {
        return '0';
    }

    return new Intl.NumberFormat('vi-VN').format(price);
};

// Parse price string to number
export const parsePrice = (priceString) => {
    if (typeof priceString === 'number') {
        return priceString;
    }

    // Remove all non-digit characters except dot and comma
    const cleaned = priceString.replace(/[^\d.,]/g, '');
    const normalized = cleaned.replace(/\./g, '').replace(',', '.');

    return parseFloat(normalized) || 0;
};
