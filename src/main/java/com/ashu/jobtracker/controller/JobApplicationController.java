package com.ashu.jobtracker.controller;

import com.ashu.jobtracker.model.JobApplication;
import com.ashu.jobtracker.repository.JobApplicationRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin
public class JobApplicationController {
    private final JobApplicationRepository repository;

    public JobApplicationController(JobApplicationRepository repository) {
        this.repository = repository;
    }

    @GetMapping
    public List<JobApplication> list(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String search) {
        return repository.search(status, search);
    }

    @GetMapping("/{id}")
    public JobApplication get(@PathVariable Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public JobApplication create(@Valid @RequestBody JobApplication application) {
        application.setId(null);
        return repository.save(application);
    }

    @PutMapping("/{id}")
    public JobApplication update(@PathVariable Long id, @Valid @RequestBody JobApplication incoming) {
        JobApplication existing = get(id);
        existing.setCompany(incoming.getCompany());
        existing.setRole(incoming.getRole());
        existing.setLocation(incoming.getLocation());
        existing.setJobType(incoming.getJobType());
        existing.setSalary(incoming.getSalary());
        existing.setStatus(incoming.getStatus());
        existing.setAppliedDate(incoming.getAppliedDate());
        existing.setRecruiterName(incoming.getRecruiterName());
        existing.setRecruiterEmail(incoming.getRecruiterEmail());
        existing.setJobUrl(incoming.getJobUrl());
        existing.setNotes(incoming.getNotes());
        return repository.save(existing);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        if (!repository.existsById(id)) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Application not found");
        }
        repository.deleteById(id);
    }

    @GetMapping("/stats")
    public Map<String, Long> stats() {
        Map<String, Long> result = new LinkedHashMap<>();
        result.put("total", repository.count());
        result.put("applied", repository.countByStatus("Applied"));
        result.put("interview", repository.countByStatus("Interview"));
        result.put("offer", repository.countByStatus("Offer"));
        result.put("rejected", repository.countByStatus("Rejected"));
        return result;
    }
}
