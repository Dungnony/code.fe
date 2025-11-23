import React, { useState } from 'react';
import CertificateList from '../components/Certificate/CertificateList';
import CertificateForm from '../components/Certificate/CertificateForm';
import { useCertificates } from '../hooks/useCertificates';
import { useStudents } from '../hooks/useStudents';
import { useCourses } from '../hooks/useCourses';
import { ICertificate } from '../types/certificate';

const CertificateManagementPage: React.FC = () => {
  const { certificates, createCertificate, updateCertificate, removeCertificate } =
    useCertificates();
  const { students } = useStudents();
  const { courses } = useCourses();

  const [openForm, setOpenForm] = useState(false);
  const [editing, setEditing] = useState<ICertificate | null>(null);

  return (
    <div className="certificate-management-page">
      <div className="page-header">
        <h1>Quản lý chứng chỉ</h1>
        <button
          className="btn btn--primary"
          onClick={() => {
            setEditing(null);
            setOpenForm(true);
          }}
        >
          + Cấp chứng chỉ
        </button>
      </div>

      <CertificateList
        certificates={certificates}
        students={students}
        courses={courses}
        onEdit={(c) => {
          setEditing(c);
          setOpenForm(true);
        }}
        onDelete={removeCertificate}
      />

      <CertificateForm
        open={openForm}
        onClose={() => setOpenForm(false)}
        initial={editing}
        students={students}
        courses={courses}
        onSubmit={(payload) => {
          if (editing) updateCertificate(editing.id, payload);
          else createCertificate(payload);
        }}
      />
    </div>
  );
};

export default CertificateManagementPage;
