    package com.wecp.medicalequipmentandtrackingsystem.controller;

    import com.wecp.medicalequipmentandtrackingsystem.dto.MaintenanceUpdateDTO;
    import com.wecp.medicalequipmentandtrackingsystem.dto.Mapper;
    import com.wecp.medicalequipmentandtrackingsystem.entitiy.Maintenance;
    import com.wecp.medicalequipmentandtrackingsystem.service.MaintenanceService;
    import org.springframework.beans.factory.annotation.Autowired;
    import org.springframework.http.HttpStatus;
    import org.springframework.http.ResponseEntity;
    import org.springframework.web.bind.annotation.*;
    import org.slf4j.Logger;
    import org.slf4j.LoggerFactory;

    import java.util.List;
    import javax.validation.Valid;

    @RestController
    public class TechnicianController {

        private static final Logger logger = LoggerFactory.getLogger(MaintenanceService.class);

        @Autowired
        MaintenanceService maintenanceService;

        public TechnicianController(MaintenanceService maintenanceService) {

            this.maintenanceService = maintenanceService;

        }

        @GetMapping("/api/technician/maintenance")
        public ResponseEntity<?> getAllMaintenance() {
            
                List<Maintenance> maintenances = maintenanceService.getAllMaintenances();

                if (maintenances == null || maintenances.isEmpty()) {
                    logger.warn("No maintenance records found.");
                    return new ResponseEntity<>("No maintenance records available.", HttpStatus.NO_CONTENT);
                }

                logger.info("All the maintenances are retrieved successfully!");
                return new ResponseEntity<>(maintenances, HttpStatus.OK);

            
        }

    @PutMapping("/api/technician/maintenance/update/{maintenanceId}")
    public ResponseEntity<Maintenance> updateMaintenance(@PathVariable Long maintenanceId,
                                                        @Valid @RequestBody MaintenanceUpdateDTO dto) {
        Maintenance maintenance = maintenanceService.findById(maintenanceId);
        Mapper.updateEntityFromDto(dto, maintenance);
        return ResponseEntity.ok(maintenanceService.updateMaintenance(maintenanceId, maintenance));
    }

    @GetMapping("/api/technician")
    public ResponseEntity<Integer> getAllTechnicians() {
        return new ResponseEntity<>(maintenanceService.getAllTechnicians(), HttpStatus.OK);
    }
    
    @GetMapping("/api/maintenance")
    public ResponseEntity<Integer> getMaintenanceCount() {
        return new ResponseEntity<>(maintenanceService.getMaintenanceCount(), HttpStatus.OK);
    }

}
