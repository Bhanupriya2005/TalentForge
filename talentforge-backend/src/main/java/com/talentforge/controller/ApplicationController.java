package com.talentforge.controller;

import com.talentforge.entity.Application;
import com.talentforge.repository.ApplicationRepository;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = {
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175"
})
public class ApplicationController {

    private final ApplicationRepository applicationRepository;

    public ApplicationController(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    @PostMapping("/apply/{jobId}")
    public Application apply(
            @PathVariable Long jobId,
            @RequestBody Map<String, Long> request) {

        Long studentId = request.get("studentId");

        Application application = new Application(jobId, studentId);

        return applicationRepository.save(application);
    }

    @GetMapping("/job/{jobId}")
    public List<Application> getApplicants(
            @PathVariable Long jobId) {

        return applicationRepository.findByJobId(jobId);
    }
}