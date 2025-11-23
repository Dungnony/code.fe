import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  return (
    <div className="not-found-page">
      <div className="not-found-container">
        <h1>404</h1>
        <p>Không tìm thấy trang</p>
        <p className="not-found-description">
          Trang bạn yêu cầu không tồn tại hoặc đã được chuyển.
        </p>
        <Link to="/" className="btn btn--primary">
          Quay lại trang chủ
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
