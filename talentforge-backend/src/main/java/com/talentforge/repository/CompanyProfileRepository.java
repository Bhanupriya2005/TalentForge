package com.talentforge.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.talentforge.entity.CompanyProfile;

public interface CompanyProfileRepository extends JpaRepository<CompanyProfile, Long> {
    Optional<CompanyProfile> findByUserId(Long userId);
}