package caresync.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "medical_records")
public class MedicalRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    public Long patientId;
    public String title;
    public String doctor;
    public String date;

    @Column(length = 2000)
    public String summary;

    @Column(columnDefinition = "text")
    public String dietPlan;
}
