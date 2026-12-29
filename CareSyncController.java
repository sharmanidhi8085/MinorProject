package caresync.backend.controller;

import caresync.backend.model.Appointment;
import caresync.backend.model.MedicalRecord;
import caresync.backend.model.Patient;
import caresync.backend.repository.AppointmentRepo;
import caresync.backend.repository.MedicalRecordRepo;
import caresync.backend.repository.PatientRepo;
import caresync.backend.service.GeminiAIService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class CareSyncController {

    private final PatientRepo patientRepo;
    private final AppointmentRepo appointmentRepo;
    private final MedicalRecordRepo recordRepo;
    private final GeminiAIService aiService;

    CareSyncController(PatientRepo patientRepo, AppointmentRepo appointmentRepo, MedicalRecordRepo recordRepo, GeminiAIService aiService) {
        this.patientRepo = patientRepo;
        this.appointmentRepo = appointmentRepo;
        this.recordRepo = recordRepo;
        this.aiService = aiService;
    }

    @PostMapping("/auth/register")
    public Patient register(@RequestBody Patient patient) {
        return patientRepo.save(patient);
    }

    @PostMapping("/auth/login")
    public Patient login(@RequestBody Map<String, String> creds) {
        return patientRepo.findByEmailAndPassword(creds.get("email"), creds.get("password"))
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));
    }

    @PostMapping("/appointments")
    public Appointment bookAppointment(@RequestBody Appointment appt) {
        return appointmentRepo.save(appt);
    }

    @GetMapping("/appointments/{patientId}")
    public List<Appointment> getAppointments(@PathVariable Long patientId) {
        return appointmentRepo.findByPatientId(patientId);
    }

    @PostMapping("/records")
    public MedicalRecord saveRecord(@RequestBody MedicalRecord record) {
        return recordRepo.save(record);
    }

    @GetMapping("/records/{patientId}")
    public List<MedicalRecord> getRecords(@PathVariable Long patientId) {
        return recordRepo.findByPatientId(patientId);
    }

    @PostMapping("/ai/analyze")
    public Map<String, String> analyzeReport(
            @RequestParam("language") String language,
            @RequestParam(value = "query", required = false) String query,
            @RequestParam(value = "reportFile", required = false) MultipartFile reportFile
    ) throws Exception {
        return aiService.generateMultilingualHealthPlan(language, query, reportFile);
    }
}