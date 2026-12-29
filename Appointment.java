package caresync.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    public Long patientId;
    public String doctorName;
    public String specialty;
    public String date;
    public String timeSlot;
    public String symptoms;
    public String status = "Confirmed";
}
