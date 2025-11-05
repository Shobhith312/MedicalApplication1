package com.wecp.medicalequipmentandtrackingsystem.service;

import com.wecp.medicalequipmentandtrackingsystem.dto.OrderDTO;
import com.wecp.medicalequipmentandtrackingsystem.entitiy.Equipment;
import com.wecp.medicalequipmentandtrackingsystem.entitiy.Hospital;
import com.wecp.medicalequipmentandtrackingsystem.entitiy.Order;
import com.wecp.medicalequipmentandtrackingsystem.entitiy.User;
import com.wecp.medicalequipmentandtrackingsystem.repository.EquipmentRepository;
import com.wecp.medicalequipmentandtrackingsystem.repository.OrderRepository;
import com.wecp.medicalequipmentandtrackingsystem.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrderService {

    private OrderRepository orderRepository;
    
    private EquipmentRepository equipmentRepository;
   
    private UserRepository userRepository;

    public OrderService(OrderRepository orderRepository, EquipmentRepository equipmentRepository,
            UserRepository userRepository) {
        this.orderRepository = orderRepository;
        this.equipmentRepository = equipmentRepository;
        this.userRepository = userRepository;
    }

    public List<Order> getAllOrders() {
        return this.orderRepository.findAll();
    }

    public Order updateOrder(Long orderId, String newStatus) {

        Order existingOrder = orderRepository.findById(orderId).get();

        if (existingOrder != null) {
            existingOrder.setStatus(newStatus);
            return orderRepository.save(existingOrder);
        } else {
            throw new RuntimeException("Order not found!");
        }
    }

    public Order createOrder(Long equipmentId, Order order) {
        order.setEquipment(equipmentRepository.findById(equipmentId).get());

        return orderRepository.save(order);
    }

    public OrderDTO convertToDto(Order order) {
        OrderDTO dto = new OrderDTO();
        dto.setId(order.getId());
        dto.setOrderDate(order.getOrderDate());
        dto.setStatus(order.getStatus());
        dto.setQuantity(order.getQuantity());
        dto.setEquipmentId(order.getEquipment().getId());

        Equipment equipment = order.getEquipment();
        if (equipment != null) {
            dto.setEquipmentName(equipment.getName());
            dto.setEquipmentDescription(equipment.getDescription());

            Hospital hospital = equipment.getHospital();
            if (hospital != null) {
                dto.setHospitalId(hospital.getId());
                dto.setHospitalName(hospital.getName());
                dto.setHospitalLocation(hospital.getLocation());
            }
        }

        return dto;
    }
    public Integer getAllSuppliers()
    {
        Integer count=0;
        List<User> users = userRepository.findAll();

            for (User user : users) {
                if("SUPPLIER".equals(user.getRole()))
                    count++;
            }
            return count;
    }
    public Integer getOrderCount() {
        return orderRepository.findAll().size();
    }

}
