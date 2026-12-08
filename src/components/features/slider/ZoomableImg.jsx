const ZoomableImg = ({ url }) => {
    const stopMobileZoomGesture = (event) => {
        if (window.innerWidth < 768) {
            event.stopPropagation();
        }
    };

    // Render
    return (
        <div
            className='swiper-zoom-container '
            onPointerDownCapture={stopMobileZoomGesture}
            onTouchStartCapture={stopMobileZoomGesture}
        >
            <img src={url} loading='lazy' />
        </div>
    );
};

export default ZoomableImg;
