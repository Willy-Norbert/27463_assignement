package kigali.clinc.clinicmanagement.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.util.Optional;
import java.util.UUID;

import kigali.clinc.clinicmanagement.domain.Office;
import kigali.clinc.clinicmanagement.repository.DoctorRepository;
import kigali.clinc.clinicmanagement.repository.OfficeRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class OfficeServiceTest {

    @Mock
    private OfficeRepository officeRepo;

    @Mock
    private DoctorRepository doctorRepo;

    @InjectMocks
    private OfficeService officeService;

    @Test
    void deletesOfficeWhenItIsNotAssignedToDoctor() {
        UUID id = UUID.randomUUID();
        Office office = new Office();
        office.setOfficeNumber(14);
        when(officeRepo.findById(id)).thenReturn(Optional.of(office));
        when(doctorRepo.existsByOfficeOfficeNumber(14)).thenReturn(false);

        assertEquals("Office deleted successfully", officeService.deleteOffice(id));

        verify(officeRepo).delete(office);
    }

    @Test
    void refusesToDeleteOfficeAssignedToDoctor() {
        UUID id = UUID.randomUUID();
        Office office = new Office();
        office.setOfficeNumber(14);
        when(officeRepo.findById(id)).thenReturn(Optional.of(office));
        when(doctorRepo.existsByOfficeOfficeNumber(14)).thenReturn(true);

        assertEquals(
                "Cannot delete office because it is assigned to a doctor",
                officeService.deleteOffice(id));
    }
}
