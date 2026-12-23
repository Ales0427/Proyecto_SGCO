package com.REA.SGCO.entity;

import java.time.Instant;

import org.springframework.data.annotation.CreatedBy;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedBy;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import jakarta.persistence.Column;
import jakarta.persistence.EntityListeners;
import jakarta.persistence.MappedSuperclass;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@MappedSuperclass
@EntityListeners(AuditingEntityListener.class)
public class Auditable {
 
    
private boolean activo = true;


@CreatedBy
@Column(name = "usuario_registro", updatable = false)
private String usuarioRegistro;


@CreatedDate
@Column(name = "fecha_registro", updatable = false)
private Instant fechaRegistro;

@LastModifiedBy
@Column(name = "usuario_modificacion")
private String usuarioModificacion;


@LastModifiedDate
@Column(name = "fecha_modificacion")
private Instant fechaModificacion;
}
